#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import {
  lstat,
  readFile,
  realpath,
  rename,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { blueprintMetadata } from "../src/config/blueprint-metadata.ts";
import { projectInitializationSchema } from "../src/schemas/project-initialization.ts";

const scriptPath = fileURLToPath(import.meta.url);
const repositoryRoot = path.resolve(path.dirname(scriptPath), "..");
const allowedWriteTargets = [...blueprintMetadata.allowedInitializationWriteTargets];
const requiredFiles = Object.values(blueprintMetadata.expectedFiles);
const requiredScripts = [
  "check",
  "build",
  "check:placeholders",
  "check:release",
  "init:project",
];
const blueprintPackageNames = new Set(blueprintMetadata.demoMarkers.packageNames);
const blueprintSiteNames = new Set(blueprintMetadata.demoMarkers.siteNames);
const blueprintEmails = new Set(blueprintMetadata.demoMarkers.emails.map((email) => email.toLowerCase()));
const blueprintPhoneValues = new Set(blueprintMetadata.demoMarkers.phones.map((phone) => normalizePhone(phone)));

class UserError extends Error {}

try {
  const options = parseArgs(process.argv.slice(2));

  if (options.help) {
    printHelp();
    process.exit(0);
  }

  const inputPath = resolveInputPath(options.input);
  const input = await readInputFile(inputPath);
  const parsedInput = validateInput(input);
  const repositoryState = await inspectRepository();
  const targetFiles = prepareTargetFiles(parsedInput, repositoryState);
  const summary = buildChangeSummary(parsedInput, repositoryState, targetFiles);
  const overwriteProtection = evaluateOverwriteProtection(repositoryState, targetFiles);

  printPreview(options, inputPath, parsedInput, summary, overwriteProtection);

  if (!options.write) {
    printFinalReport({
      status: "Vorschau erfolgreich",
      options,
      inputPath,
      parsedInput,
      targetFiles,
      validationResults: [],
      changedFiles: [],
    });
    process.exit(0);
  }

  if (overwriteProtection.blocked.length > 0 && !options.force) {
    throw new UserError(
      [
        "Schreibvorgang blockiert: Zielwerte sind bereits abweichend individualisiert.",
        ...overwriteProtection.blocked.map((item) => `- ${item}`),
        "Pruefe die Vorschau und verwende --force nur fuer eine bewusst gewollte Ueberschreibung.",
      ].join("\n"),
    );
  }

  const writeResult = await writeTargetFiles(targetFiles);
  let validationResults = [];

  if (options.skipValidation) {
    console.log("\nFolgepruefungen wurden durch --skip-validation uebersprungen.");
  } else {
    validationResults = runPostWriteValidation();
  }

  const failedValidation = validationResults.some((result) => result.exitCode !== 0);
  const status = failedValidation
    ? "Dateien geschrieben, Validierung fehlgeschlagen"
    : writeResult.changedFiles.length === 0
      ? "Bereits im Zielzustand"
      : "Technisch initialisiert";

  printFinalReport({
    status,
    options,
    inputPath,
    parsedInput,
    targetFiles,
    validationResults,
    changedFiles: writeResult.changedFiles,
  });

  process.exit(failedValidation ? 1 : 0);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  console.error("\nStatus: Blockiert");
  process.exit(1);
}

function parseArgs(args) {
  const options = {
    input: undefined,
    write: false,
    force: false,
    skipValidation: false,
    help: false,
  };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "--help") {
      options.help = true;
      continue;
    }

    if (arg === "--write") {
      options.write = true;
      continue;
    }

    if (arg === "--force") {
      options.force = true;
      continue;
    }

    if (arg === "--skip-validation") {
      options.skipValidation = true;
      continue;
    }

    if (arg === "--input") {
      const value = args[index + 1];

      if (!value || value.startsWith("--")) {
        throw new UserError("Fehlender Wert fuer --input.");
      }

      if (options.input) {
        throw new UserError("--input darf nur einmal angegeben werden.");
      }

      options.input = value;
      index += 1;
      continue;
    }

    throw new UserError(`Unbekanntes Argument: ${arg}. Unterstuetzt werden --input, --write, --force, --skip-validation und --help.`);
  }

  if (options.help) {
    return options;
  }

  if (!options.input) {
    throw new UserError("Pflichtargument fehlt: --input <path>.");
  }

  if (options.force && !options.write) {
    throw new UserError("--force darf nur zusammen mit --write verwendet werden.");
  }

  if (options.skipValidation && !options.write) {
    throw new UserError("--skip-validation darf nur zusammen mit --write verwendet werden.");
  }

  return options;
}

function printHelp() {
  console.log(`Projektinitialisierer

Aufrufe:
  npm run init:project -- --input ./project-input.json
    Vorschau: validiert die Eingabe und zeigt geplante Aenderungen. Es wird nichts geschrieben.

  npm run init:project -- --input ./project-input.json --write
    Schreibt ausschliesslich src/config/site.ts und package.json, sofern der Ueberschreibschutz dies erlaubt.

  npm run init:project -- --input ./project-input.json --write --force
    Erlaubt die bewusste Ueberschreibung bereits abweichend individualisierter Zielwerte.

  npm run init:project -- --input ./project-input.json --write --skip-validation
    Schreibt Dateien, ueberspringt aber nur die nachgelagerten Projektbefehle.

Unterstuetzte Argumente:
  --input <path>       JSON-Eingabedatei, relativ zum aktuellen Arbeitsverzeichnis oder absolut.
  --write              Aktiviert Schreiboperationen.
  --force              Nur mit --write; ueberschreibt abweichend individualisierte Zielwerte.
  --skip-validation    Nur mit --write; ueberspringt npm run check, build und check:placeholders.
  --help               Zeigt diese Hilfe.`);
}

function resolveInputPath(inputPath) {
  return path.resolve(process.cwd(), inputPath);
}

async function readInputFile(inputPath) {
  let fileStats;

  try {
    fileStats = await stat(inputPath);
  } catch (error) {
    throw new UserError(`Eingabedatei kann nicht gelesen werden: ${formatFsError(error)}`);
  }

  if (!fileStats.isFile()) {
    throw new UserError("Eingabepfad verweist nicht auf eine Datei.");
  }

  let content;

  try {
    content = await readFile(inputPath, "utf8");
  } catch (error) {
    throw new UserError(`Eingabedatei ist nicht lesbar: ${formatFsError(error)}`);
  }

  try {
    const parsed = JSON.parse(content);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new UserError("JSON-Wurzel muss ein Objekt sein.");
    }

    return parsed;
  } catch (error) {
    if (error instanceof UserError) {
      throw error;
    }

    throw new UserError(`Eingabedatei enthaelt kein gueltiges JSON: ${error.message}`);
  }
}

function validateInput(input) {
  const result = projectInitializationSchema.safeParse(input);

  if (result.success) {
    return result.data;
  }

  const issues = result.error.issues
    .map((issue) => ({
      path: issue.path.length > 0 ? issue.path.join(".") : "<root>",
      message: issue.message,
    }))
    .sort((first, second) => compareStrings(first.path, second.path) || compareStrings(first.message, second.message));

  throw new UserError([
    "Eingabevalidierung fehlgeschlagen:",
    ...issues.map((issue) => `${issue.path}: ${issue.message}`),
  ].join("\n"));
}

async function inspectRepository() {
  const files = new Map();

  for (const relativePath of requiredFiles) {
    const absolutePath = resolveRepositoryPath(relativePath);

    try {
      const fileStats = await stat(absolutePath);

      if (!fileStats.isFile()) {
        throw new UserError(`Repository-Vorpruefung fehlgeschlagen: ${relativePath} ist keine Datei.`);
      }

      files.set(relativePath, await readFile(absolutePath, "utf8"));
    } catch (error) {
      if (error instanceof UserError) {
        throw error;
      }

      throw new UserError(`Repository-Vorpruefung fehlgeschlagen: ${relativePath} fehlt oder ist nicht lesbar.`);
    }
  }

  const packageJson = parsePackageJson(files.get("package.json"));
  const missingScripts = requiredScripts.filter((scriptName) => !packageJson.scripts?.[scriptName]);

  if (missingScripts.length > 0) {
    throw new UserError(`Repository-Vorpruefung fehlgeschlagen: package.json vermisst Scripts: ${missingScripts.join(", ")}.`);
  }

  if (typeof packageJson.name !== "string" || packageJson.name.trim().length === 0) {
    throw new UserError("Repository-Vorpruefung fehlgeschlagen: package.json.name kann nicht gelesen werden.");
  }

  const siteConfigContent = files.get("src/config/site.ts");

  if (
    !siteConfigContent.includes("siteConfigSchema") ||
    !siteConfigContent.includes("siteConfigSchema.parse") ||
    !siteConfigContent.includes("export const siteConfig")
  ) {
    throw new UserError("Repository-Vorpruefung fehlgeschlagen: src/config/site.ts besitzt nicht die erwartete grobe Struktur.");
  }

  const currentSiteValues = extractCurrentSiteValues(siteConfigContent);

  return {
    files,
    packageJson,
    currentPackageName: packageJson.name,
    currentSiteValues,
  };
}

function parsePackageJson(content) {
  try {
    const parsed = JSON.parse(content);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("package.json root is not an object");
    }

    return parsed;
  } catch (error) {
    throw new UserError(`Repository-Vorpruefung fehlgeschlagen: package.json ist kein gueltiges JSON: ${error.message}`);
  }
}

function extractCurrentSiteValues(siteConfigContent) {
  return {
    siteName: extractStringProperty(siteConfigContent, "name"),
    shortName: extractStringProperty(siteConfigContent, "shortName"),
    description: extractStringProperty(siteConfigContent, "description"),
    locale: extractStringProperty(siteConfigContent, "locale"),
    email: extractStringProperty(siteConfigContent, "email"),
    phone: extractStringProperty(siteConfigContent, "phone"),
    phoneDisplay: extractStringProperty(siteConfigContent, "phoneDisplay"),
  };
}

function extractStringProperty(content, propertyName) {
  const expression = new RegExp(`(?:"${propertyName}"|${propertyName}):\\s*"([^"\\\\]*(?:\\\\.[^"\\\\]*)*)"`);
  const match = expression.exec(content);
  return match ? JSON.parse(`"${match[1]}"`) : undefined;
}

function prepareTargetFiles(input, repositoryState) {
  const siteConfigContent = generateSiteConfigContent(input.siteConfig);
  const nextPackageJson = {
    ...repositoryState.packageJson,
    name: input.project.packageName,
  };
  const packageJsonContent = `${JSON.stringify(nextPackageJson, null, 2)}\n`;

  return [
    createTargetFile("src/config/site.ts", repositoryState.files.get("src/config/site.ts"), siteConfigContent),
    createTargetFile("package.json", repositoryState.files.get("package.json"), packageJsonContent),
  ];
}

function createTargetFile(relativePath, currentContent, nextContent) {
  assertAllowedTarget(relativePath);

  return {
    relativePath,
    absolutePath: resolveRepositoryPath(relativePath),
    currentContent,
    nextContent,
    changed: currentContent !== nextContent,
  };
}

function generateSiteConfigContent(siteConfig) {
  return `import { siteConfigSchema } from "../schemas/site-config.ts";\n\nexport const siteConfig = siteConfigSchema.parse(${JSON.stringify(siteConfig, null, 2)});\n`;
}

function buildChangeSummary(input, repositoryState, targetFiles) {
  const currentSite = repositoryState.currentSiteValues;
  const nextSite = input.siteConfig;

  return [
    fieldChange("site.name", currentSite.siteName, nextSite.site.name),
    fieldChange("site.shortName", currentSite.shortName, nextSite.site.shortName),
    fieldChange("site.description", currentSite.description, nextSite.site.description),
    fieldChange("site.locale", currentSite.locale, nextSite.site.locale),
    fieldChange("contact.email", currentSite.email, nextSite.contact.email),
    fieldChange("contact.phone", currentSite.phone, nextSite.contact.phone),
    fieldChange("contact.phoneDisplay", currentSite.phoneDisplay, nextSite.contact.phoneDisplay),
    `navigation: ${nextSite.navigation.length} Eintraege aus Eingabe`,
    `defaultCta: ${formatValue(nextSite.defaultCta.label)} -> ${formatValue(nextSite.defaultCta.href)}`,
    fieldChange("package.json.name", repositoryState.currentPackageName, input.project.packageName),
    ...targetFiles.map((targetFile) => `${targetFile.relativePath}: ${targetFile.changed ? "wird geaendert" : "bleibt unveraendert"}`),
  ].filter(Boolean);
}

function fieldChange(pathName, currentValue, nextValue) {
  if (currentValue === undefined && nextValue === undefined) {
    return undefined;
  }

  return `${pathName}: ${formatValue(currentValue)} -> ${formatValue(nextValue)}`;
}

function formatValue(value) {
  if (value === undefined) {
    return "<nicht gesetzt>";
  }

  return JSON.stringify(value);
}

function evaluateOverwriteProtection(repositoryState, targetFiles) {
  const currentSite = repositoryState.currentSiteValues;
  const isCurrentSiteBlueprint =
    blueprintSiteNames.has(currentSite.siteName ?? "") ||
    blueprintSiteNames.has(currentSite.shortName ?? "") ||
    blueprintEmails.has((currentSite.email ?? "").toLowerCase()) ||
    blueprintPhoneValues.has(normalizePhone(currentSite.phone ?? "")) ||
    blueprintPhoneValues.has(normalizePhone(currentSite.phoneDisplay ?? ""));
  const blocked = [];

  for (const targetFile of targetFiles) {
    if (!targetFile.changed) {
      continue;
    }

    if (targetFile.relativePath === "package.json" && !blueprintPackageNames.has(repositoryState.currentPackageName)) {
      blocked.push("package.json enthaelt bereits einen abweichenden Paketnamen.");
    }

    if (targetFile.relativePath === "src/config/site.ts" && !isCurrentSiteBlueprint) {
      blocked.push("src/config/site.ts enthaelt bereits abweichende Site- oder Kontaktwerte.");
    }
  }

  return { blocked, isCurrentSiteBlueprint };
}

function normalizePhone(value) {
  const trimmedValue = value.trim();
  const hasLeadingPlus = trimmedValue.startsWith("+");
  const digits = trimmedValue.replace(/\D/g, "");

  return `${hasLeadingPlus ? "+" : ""}${digits}`;
}

function printPreview(options, inputPath, input, summary, overwriteProtection) {
  console.log(`Modus: ${options.write ? "Schreiben" : "Vorschau"}`);
  console.log(`Eingabe: ${formatPath(inputPath)}`);
  console.log(`Validierter Paketname: ${input.project.packageName}`);
  console.log(`Force: ${options.force ? "ja" : "nein"}`);
  console.log(`Folgepruefungen ueberspringen: ${options.skipValidation ? "ja" : "nein"}`);
  console.log("Geplante Dateien:");

  for (const relativePath of allowedWriteTargets) {
    console.log(`- ${relativePath}`);
  }

  console.log("\nAenderungsuebersicht:");

  for (const item of summary) {
    console.log(`- ${item}`);
  }

  if (overwriteProtection.blocked.length > 0) {
    console.log("\nUeberschreibschutz:");

    for (const item of overwriteProtection.blocked) {
      console.log(`- ${item}`);
    }
  }
}

async function writeTargetFiles(targetFiles) {
  const originalContents = new Map(targetFiles.map((targetFile) => [targetFile.relativePath, targetFile.currentContent]));
  const writtenFiles = [];
  const tempFiles = [];

  try {
    for (const targetFile of targetFiles) {
      if (!targetFile.changed) {
        continue;
      }

      await assertSafeTargetPath(targetFile.relativePath, targetFile.absolutePath);
      const tempPath = `${targetFile.absolutePath}.tmp-${process.pid}-${Date.now()}`;
      tempFiles.push(tempPath);
      await writeFile(tempPath, targetFile.nextContent, "utf8");
      await rename(tempPath, targetFile.absolutePath);
      writtenFiles.push(targetFile);

      if (process.env.BLUEPRINT_INIT_TEST_FAIL_AFTER_FIRST_WRITE === "1" && writtenFiles.length === 1) {
        throw new Error("Simulated write failure for rollback test.");
      }
    }
  } catch (error) {
    for (const writtenFile of writtenFiles.reverse()) {
      await writeFile(writtenFile.absolutePath, originalContents.get(writtenFile.relativePath), "utf8");
    }

    await Promise.all(tempFiles.map((tempPath) => rm(tempPath, { force: true }).catch(() => undefined)));
    throw new UserError(`Schreibvorgang fehlgeschlagen, bereits geschriebene Dateien wurden wiederhergestellt: ${formatFsError(error)}`);
  }

  await Promise.all(tempFiles.map((tempPath) => rm(tempPath, { force: true }).catch(() => undefined)));

  return { changedFiles: writtenFiles.map((targetFile) => targetFile.relativePath) };
}

function runPostWriteValidation() {
  const commands = [
    ["npm", ["run", "check"]],
    ["npm", ["run", "build"]],
    ["npm", ["run", "check:placeholders"]],
  ];
  const results = [];

  for (const [command, args] of commands) {
    console.log(`\nFuehre aus: ${command} ${args.join(" ")}`);
    const result = spawnSync(command, args, {
      cwd: repositoryRoot,
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    const exitCode = typeof result.status === "number" ? result.status : 1;
    results.push({ command: `${command} ${args.join(" ")}`, exitCode });

    if (exitCode !== 0) {
      break;
    }
  }

  return results;
}

function printFinalReport({ status, options, inputPath, parsedInput, targetFiles, validationResults, changedFiles }) {
  console.log("\nErgebnisbericht");
  console.log(`Status: ${status}`);
  console.log(`Modus: ${options.write ? "Schreiben" : "Vorschau"}`);
  console.log(`Eingabedatei: ${formatPath(inputPath)}`);
  console.log(`Validierter Paketname: ${parsedInput.project.packageName}`);
  console.log(`Geaenderte Dateien: ${changedFiles.length > 0 ? changedFiles.join(", ") : "keine"}`);
  console.log(`Unveraenderte Dateien: ${targetFiles.filter((targetFile) => !targetFile.changed).map((targetFile) => targetFile.relativePath).join(", ") || "keine"}`);
  console.log(`--force verwendet: ${options.force ? "ja" : "nein"}`);
  console.log(`Folgepruefungen uebersprungen: ${options.skipValidation ? "ja" : "nein"}`);

  if (validationResults.length > 0) {
    console.log("Folgepruefungen:");

    for (const result of validationResults) {
      console.log(`- ${result.command}: Exit-Code ${result.exitCode}`);
    }
  }

  console.log("Verbleibende Aufgaben:");
  console.log("- Rechtsseiten bleiben Blueprint-Platzhalter mit noindex bis zur Freigabe.");
  console.log("- Startseiten-Demoinhalte muessen redaktionell geprueft und ersetzt werden.");
  console.log("- npm run check:release bleibt vor Veroeffentlichung verpflichtend.");
  console.log("- package-lock.json wird nicht direkt geaendert; bei geaendertem Paketnamen muss der Lockfile separat synchronisiert werden.");
}

function assertAllowedTarget(relativePath) {
  const normalizedPath = relativePath.split(path.sep).join("/");

  if (!allowedWriteTargets.includes(normalizedPath)) {
    throw new UserError(`Nicht erlaubter Zielpfad: ${relativePath}`);
  }
}

async function assertSafeTargetPath(relativePath, absolutePath) {
  assertAllowedTarget(relativePath);

  const rootRealPath = await realpath(repositoryRoot);
  const targetDirectoryRealPath = await realpath(path.dirname(absolutePath));
  const targetStats = await lstat(absolutePath);
  const resolvedTargetPath = path.resolve(absolutePath);
  const relativeFromRoot = path.relative(rootRealPath, resolvedTargetPath);
  const relativeDirectoryFromRoot = path.relative(rootRealPath, targetDirectoryRealPath);

  if (relativeFromRoot.startsWith("..") || path.isAbsolute(relativeFromRoot)) {
    throw new UserError(`Unsicherer Zielpfad ausserhalb des Repositorys: ${relativePath}`);
  }

  if (relativeDirectoryFromRoot.startsWith("..") || path.isAbsolute(relativeDirectoryFromRoot)) {
    throw new UserError(`Unsicheres Zielverzeichnis ausserhalb des Repositorys: ${relativePath}`);
  }

  if (targetStats.isSymbolicLink()) {
    throw new UserError(`Zielpfad darf kein symbolischer Link sein: ${relativePath}`);
  }
}

function resolveRepositoryPath(relativePath) {
  assertAllowedOrRequiredPath(relativePath);
  return path.join(repositoryRoot, relativePath);
}

function assertAllowedOrRequiredPath(relativePath) {
  const normalizedPath = relativePath.split(path.sep).join("/");

  if (!allowedWriteTargets.includes(normalizedPath) && !requiredFiles.includes(normalizedPath)) {
    throw new UserError(`Unerwarteter Repository-Pfad: ${relativePath}`);
  }
}

function formatPath(filePath) {
  const relativePath = path.relative(repositoryRoot, filePath);

  if (!relativePath.startsWith("..") && !path.isAbsolute(relativePath)) {
    return relativePath.split(path.sep).join("/");
  }

  return path.relative(process.cwd(), filePath).split(path.sep).join("/");
}

function formatFsError(error) {
  return error instanceof Error ? error.message : String(error);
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
