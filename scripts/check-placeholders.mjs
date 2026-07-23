#!/usr/bin/env node

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let mode;

const includeDirectories = ["src", "public"];
const excludedDirectoryNames = new Set(["node_modules", "dist", ".git", ".astro", "docs"]);
const excludedRelativeFiles = new Set([path.normalize("scripts/check-placeholders.mjs")]);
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
]);

const rules = [
  {
    id: "placeholder-email",
    description: "Die Blueprint-E-Mail-Adresse wurde noch nicht ersetzt.",
    pattern: /kontakt@example\.com/gi,
    severity: "error",
  },
  {
    id: "placeholder-phone",
    description: "Die Blueprint-Telefonnummer wurde noch nicht ersetzt.",
    pattern: /\+49\s*0{3}\s*0{6}|\+490{9}/gi,
    severity: "error",
  },
  {
    id: "placeholder-site-name",
    description: "Der Blueprint-Website-Name wurde noch nicht ersetzt.",
    pattern: /Website Blueprint/g,
    severity: "error",
  },
  {
    id: "placeholder-imprint",
    description: "Die Impressumsseite enthaelt weiterhin den Blueprint-Platzhalterhinweis.",
    pattern: /enthaelt noch kein\s+veroeffentlichungsfertiges Impressum/gi,
    severity: "error",
  },
  {
    id: "placeholder-privacy",
    description: "Die Datenschutzseite enthaelt weiterhin den Blueprint-Platzhalterhinweis.",
    pattern: /enthaelt noch keine\s+veroeffentlichungsfertige Datenschutzerklaerung/gi,
    severity: "error",
  },
  {
    id: "placeholder-imprint-noindex",
    description: "Die Impressumsseite ist weiterhin als unfertiger noindex-Platzhalter markiert.",
    pattern: /noindex\s*=\s*{\s*true\s*}/gi,
    severity: "error",
    files: ["src/pages/impressum.astro"],
  },
  {
    id: "placeholder-privacy-noindex",
    description: "Die Datenschutzseite ist weiterhin als unfertiger noindex-Platzhalter markiert.",
    pattern: /noindex\s*=\s*{\s*true\s*}/gi,
    severity: "error",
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
  node scripts/check-placeholders.mjs
    Informationsmodus: meldet bekannte Blueprint-Platzhalter und endet mit Exit-Code 0.

  node scripts/check-placeholders.mjs --strict
    Release-Modus: meldet bekannte Blueprint-Platzhalter und endet mit Fehlercode bei kritischen Treffern.

  node scripts/check-placeholders.mjs --help
    Zeigt diese Hilfe.`);
}

function validateRules(ruleList) {
  const ids = new Set();

  for (const rule of ruleList) {
    if (!rule.id || !rule.description || !(rule.pattern instanceof RegExp) || !rule.severity) {
      throw new Error("Eine Platzhalterregel ist unvollstaendig definiert.");
    }

    if (ids.has(rule.id)) {
      throw new Error(`Doppelte Regel-ID: ${rule.id}`);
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
      const key = `${relativePath}:${line}:${rule.id}`;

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
      });
    }
  }

  return findings;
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
    compareStrings(first.ruleId, second.ruleId)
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
    console.log(`[${finding.ruleId}] ${finding.description}`);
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

  console.log("Blueprint-Platzhalterpruefung abgeschlossen.");
  console.log(`${findings.length} Fundstellen in ${fileCount} Dateien.`);
  console.log("Informationsmodus: Treffer fuehren nicht zu einem Fehler.");
}

function toRelativePath(filePath) {
  return path.relative(projectRoot, filePath).split(path.sep).join("/");
}