#!/usr/bin/env node

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { blueprintMetadata } from "../src/config/blueprint-metadata.ts";
import { siteConfig } from "../src/config/site.ts";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let mode;

const includeDirectories = ["src", "public"];
const excludedDirectoryNames = new Set(["node_modules", "dist", ".git", ".astro", "docs"]);
const excludedRelativeFiles = new Set([
  path.normalize("scripts/check-placeholders.mjs"),
  path.normalize("src/config/blueprint-metadata.ts"),
]);
const textExtensions = new Set([
  ".astro",
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".cjs",
  ".json",
  ".md",
  ".mdx",
  ".html",
  ".css",
  ".txt",
  ".xml",
  ".svg",
]);

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const markerRules = [
  ...blueprintMetadata.demoMarkers.emails.map((value) => ({
    id: "demo-email",
    description: "Eine bekannte Blueprint- oder Demo-E-Mail-Adresse ist noch vorhanden.",
    pattern: new RegExp(escapeRegExp(value), "gi"),
    severity: "error",
    category: "demo-content",
  })),
  ...blueprintMetadata.demoMarkers.phones.map((value) => ({
    id: "demo-phone",
    description: "Eine bekannte Blueprint- oder Demo-Telefonnummer ist noch vorhanden.",
    pattern: new RegExp(escapeRegExp(value), "gi"),
    severity: "error",
    category: "demo-content",
  })),
  ...blueprintMetadata.demoMarkers.siteNames.map((value) => ({
    id: "demo-site-name",
    description: "Ein bekannter Blueprint- oder Demo-Name ist noch vorhanden.",
    pattern: new RegExp(escapeRegExp(value), "g"),
    severity: "error",
    category: "demo-content",
  })),
  ...blueprintMetadata.demoMarkers.domains.map((value) => ({
    id: "demo-domain",
    description: "Eine bekannte Blueprint- oder Demo-Domain ist noch vorhanden.",
    pattern: new RegExp(escapeRegExp(value), "gi"),
    severity: "error",
    category: "demo-content",
  })),
  ...blueprintMetadata.demoMarkers.assetPlaceholders.map((value) => ({
    id: "asset-placeholder",
    description: "Ein generischer Asset-Placeholder ist noch referenziert.",
    pattern: new RegExp(escapeRegExp(value), "gi"),
    severity: "warning",
    category: "asset-placeholder",
  })),
  ...blueprintMetadata.demoMarkers.contentTerms.map((value) => ({
    id: "demo-content-term",
    description: "Ein bekannter Demo- oder Branchenbegriff ist noch vorhanden.",
    pattern: new RegExp(escapeRegExp(value), "g"),
    severity: "warning",
    category: "demo-content",
  })),
];

const rules = [
  ...markerRules,
  {
    id: "placeholder-imprint",
    description: "Die Impressumsseite enthaelt weiterhin den Blueprint-Platzhalterhinweis.",
    pattern: /enthaelt noch kein\s+veroeffentlichungsfertiges Impressum/gi,
    severity: "error",
    category: "legal-placeholder",
  },
  {
    id: "placeholder-privacy",
    description: "Die Datenschutzseite enthaelt weiterhin den Blueprint-Platzhalterhinweis.",
    pattern: /enthaelt noch keine\s+veroeffentlichungsfertige Datenschutzerklaerung/gi,
    severity: "error",
    category: "legal-placeholder",
  },
  {
    id: "placeholder-imprint-noindex",
    description: "Die Impressumsseite ist weiterhin als unfertiger noindex-Platzhalter markiert.",
    pattern: /noindex\s*=\s*{\s*true\s*}/gi,
    severity: "error",
    category: "legal-placeholder",
    files: ["src/pages/impressum.astro"],
  },
  {
    id: "placeholder-privacy-noindex",
    description: "Die Datenschutzseite ist weiterhin als unfertiger noindex-Platzhalter markiert.",
    pattern: /noindex\s*=\s*{\s*true\s*}/gi,
    severity: "error",
    category: "legal-placeholder",
    files: ["src/pages/datenschutz.astro"],
  },
];

try {
  mode = parseArgs(process.argv.slice(2));

  if (mode.help) {
    printHelp();
    process.exit(0);
  }

  validateRules(rules);

  const files = await collectFiles(projectRoot);
  const findings = [];

  for (const filePath of files) {
    const relativePath = toRelativePath(filePath);
    const content = await readFile(filePath, "utf8");
    findings.push(...findPlaceholders(relativePath, content));
  }

  findings.push(...await findTechnicalSeoIssues());

  findings.sort(compareFindings);
  printFindings(findings);
  printSummary(findings, mode.strict);

  if (mode.strict && findings.some((finding) => finding.severity === "error")) {
    process.exit(1);
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Technischer Fehler bei der Blueprint-Platzhalterpruefung: ${message}`);
  process.exit(1);
}

function parseArgs(args) {
  const parsed = { strict: false, help: false };

  for (const arg of args) {
    if (arg === "--strict") {
      parsed.strict = true;
      continue;
    }

    if (arg === "--help") {
      parsed.help = true;
      continue;
    }

    throw new Error(`Unbekanntes Argument: ${arg}. Unterstuetzt werden --strict und --help.`);
  }

  return parsed;
}

function printHelp() {
  console.log(`Blueprint-Platzhalterpruefung

Aufrufe:
  node --experimental-strip-types scripts/check-placeholders.mjs
    Informationsmodus: meldet bekannte Blueprint-Platzhalter und endet mit Exit-Code 0.

  node --experimental-strip-types scripts/check-placeholders.mjs --strict
    Release-Modus: meldet bekannte Blueprint-Platzhalter und endet mit Fehlercode bei kritischen Treffern.

  node --experimental-strip-types scripts/check-placeholders.mjs --help
    Zeigt diese Hilfe.`);
}

function validateRules(ruleList) {
  const ids = new Set();

  for (const rule of ruleList) {
    if (!rule.id || !rule.description || !(rule.pattern instanceof RegExp) || !rule.severity || !rule.category) {
      throw new Error("Eine Platzhalterregel ist unvollstaendig definiert.");
    }

    if (!rule.pattern.global) {
      throw new Error(`Regel ${rule.id} muss ein globales Regex-Muster verwenden.`);
    }

    ids.add(rule.id);
  }
}

async function collectFiles(root) {
  const files = [];

  for (const directory of includeDirectories) {
    const absoluteDirectory = path.join(root, directory);

    try {
      await walkDirectory(absoluteDirectory, files);
    } catch (error) {
      if (error && error.code === "ENOENT" && directory === "public") {
        continue;
      }

      throw error;
    }
  }

  return files.sort((first, second) => compareStrings(toRelativePath(first), toRelativePath(second)));
}

async function walkDirectory(directory, files) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    const relativePath = toRelativePath(absolutePath);

    if (entry.isDirectory()) {
      if (!excludedDirectoryNames.has(entry.name)) {
        await walkDirectory(absolutePath, files);
      }
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    if (excludedRelativeFiles.has(path.normalize(relativePath))) {
      continue;
    }

    if (textExtensions.has(path.extname(entry.name))) {
      files.push(absolutePath);
    }
  }
}

function findPlaceholders(relativePath, content) {
  const lineStarts = getLineStarts(content);
  const findings = [];
  const seen = new Set();

  for (const rule of rules) {
    if (rule.files && !rule.files.includes(relativePath)) {
      continue;
    }

    rule.pattern.lastIndex = 0;

    for (const match of content.matchAll(rule.pattern)) {
      const index = match.index ?? 0;
      const line = getLineNumber(lineStarts, index);
      const key = `${relativePath}:${line}:${rule.id}:${rule.description}`;

      if (seen.has(key)) {
        continue;
      }

      seen.add(key);
      findings.push({
        file: relativePath,
        line,
        ruleId: rule.id,
        description: rule.description,
        severity: rule.severity,
        category: rule.category,
      });
    }
  }

  return findings;
}

async function findTechnicalSeoIssues() {
  const findings = [];
  const requiredFiles = [
    ["src/pages/404.astro", "seo-404-page", "Die technische 404-Seite fehlt."],
    ["src/pages/sitemap.xml.ts", "seo-sitemap", "Die Sitemap-Route fehlt."],
    ["src/pages/robots.txt.ts", "seo-robots", "Die robots.txt-Route fehlt."],
    ["src/pages/site.webmanifest.ts", "seo-manifest", "Das Web-App-Manifest fehlt."],
    ["public/favicon.svg", "seo-favicon-svg", "Das SVG-Favicon fehlt."],
    ["public/favicon.ico", "seo-favicon-ico", "Das ICO-Favicon fehlt."],
    ["public/apple-touch-icon.png", "seo-apple-touch-icon", "Das Apple-Touch-Icon fehlt."],
    [siteConfig.seo.defaultOgImage.replace(/^\//, "public/"), "seo-og-image", "Das konfigurierte Default-Open-Graph-Bild fehlt."],
    ...siteConfig.seo.manifest.icons.map((icon) => [icon.src.replace(/^\//, "public/"), "seo-manifest-icon", `Das konfigurierte Manifest-Icon ${icon.src} fehlt.`]),
  ];

  for (const [relativePath, ruleId, description] of requiredFiles) {
    if (!(await fileExists(path.join(projectRoot, relativePath)))) {
      findings.push(createTechnicalFinding(relativePath, ruleId, description));
    }
  }

  const layout = await readProjectText("src/layouts/Layout.astro");
  const requiredLayoutPatterns = [
    [/<link rel="canonical"/i, "seo-layout-canonical", "Das Layout rendert keinen Canonical-Link."],
    [/<meta name="robots"/i, "seo-layout-robots", "Das Layout rendert keine Robots-Metadaten."],
    [/<meta property="og:title"/i, "seo-layout-og-title", "Das Layout rendert keinen og:title."],
    [/<meta property="og:image"/i, "seo-layout-og-image", "Das Layout rendert kein og:image."],
    [/<meta name="twitter:card"/i, "seo-layout-twitter-card", "Das Layout rendert keine Twitter-Card-Metadaten."],
    [/<link rel="manifest"/i, "seo-layout-manifest", "Das Layout verlinkt kein Manifest."],
  ];

  for (const [pattern, ruleId, description] of requiredLayoutPatterns) {
    if (!pattern.test(layout)) {
      findings.push(createTechnicalFinding("src/layouts/Layout.astro", ruleId, description));
    }
  }

  return findings;
}

async function readProjectText(relativePath) {
  try {
    return await readFile(path.join(projectRoot, relativePath), "utf8");
  } catch {
    return "";
  }
}

async function fileExists(filePath) {
  try {
    await readFile(filePath);
    return true;
  } catch {
    return false;
  }
}

function createTechnicalFinding(file, ruleId, description) {
  return {
    file,
    line: 1,
    ruleId,
    description,
    severity: "error",
    category: "technical-seo",
  };
}

function getLineStarts(content) {
  const starts = [0];

  for (let index = 0; index < content.length; index += 1) {
    if (content[index] === "\n") {
      starts.push(index + 1);
    }
  }

  return starts;
}

function getLineNumber(lineStarts, index) {
  let low = 0;
  let high = lineStarts.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);

    if (lineStarts[middle] <= index) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return high + 1;
}

function compareFindings(first, second) {
  return (
    compareStrings(first.file, second.file) ||
    first.line - second.line ||
    compareStrings(first.ruleId, second.ruleId) ||
    compareStrings(first.description, second.description)
  );
}

function compareStrings(first, second) {
  if (first < second) {
    return -1;
  }

  if (first > second) {
    return 1;
  }

  return 0;
}

function printFindings(findings) {
  if (findings.length === 0) {
    console.log("Keine Blueprint-Platzhalter gefunden.");
    return;
  }

  for (const finding of findings) {
    console.log(`${finding.file}:${finding.line}`);
    console.log(`[${finding.severity}/${finding.category}/${finding.ruleId}] ${finding.description}`);
  }
}

function printSummary(findings, strict) {
  const fileCount = new Set(findings.map((finding) => finding.file)).size;

  if (findings.length === 0) {
    return;
  }

  console.log("");

  if (strict) {
    const criticalCount = findings.filter((finding) => finding.severity === "error").length;

    if (criticalCount > 0) {
      console.log("Release-Pruefung fehlgeschlagen.");
      console.log(`${criticalCount} veroeffentlichungskritische Blueprint-Platzhalter wurden gefunden.`);
    } else {
      console.log("Release-Pruefung abgeschlossen.");
      console.log("Keine veroeffentlichungskritischen Blueprint-Platzhalter gefunden.");
    }

    return;
  }

  const errorCount = findings.filter((finding) => finding.severity === "error").length;
  const warningCount = findings.filter((finding) => finding.severity === "warning").length;
  console.log("Blueprint-Platzhalterpruefung abgeschlossen.");
  console.log(`${findings.length} Fundstellen in ${fileCount} Dateien.`);
  console.log(`${errorCount} kritisch, ${warningCount} Hinweis.`);
  console.log("Informationsmodus: Treffer fuehren nicht zu einem Fehler.");
}

function toRelativePath(filePath) {
  return path.relative(projectRoot, filePath).split(path.sep).join("/");
}
