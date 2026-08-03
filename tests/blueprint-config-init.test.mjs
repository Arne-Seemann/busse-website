import test from "node:test";
import assert from "node:assert/strict";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { projectInitializationSchema } from "../src/schemas/project-initialization.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tempRootBase = path.join(root, ".tmp-tests");

const validSiteConfig = {
  site: {
    name: "Klarwerk GmbH",
    shortName: "Klarwerk",
    description: "Oeffentliche Website fuer ein kleines Unternehmen.",
    locale: "de-DE",
    url: "https://klarwerk.test",
  },
  seo: {
    defaultTitle: "Klarwerk GmbH",
    titleTemplate: "%s | Klarwerk GmbH",
    defaultDescription: "Oeffentliche Website fuer ein kleines Unternehmen.",
    defaultOgImage: "/images/seo/og-default.png",
    themeColor: "#1f4f46",
    robotsDefault: "index, follow",
    ogLocale: "de_DE",
    manifest: {
      display: "browser",
      backgroundColor: "#ffffff",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
  },
  contact: {
    email: "kontakt@klarwerk.test",
    phone: "+491234567891",
    phoneDisplay: "+49 1234 567891",
  },
  navigation: [{ label: "Kontakt", href: "/kontakt" }],
  defaultCta: { label: "Kontakt", href: "/kontakt" },
  header: {
    showNavigation: true,
    showDefaultCta: true,
    contactLink: { enabled: true, type: "email", label: "Kontakt" },
  },
  footer: {
    legalLinks: [
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
    ],
  },
};

const validInput = () => ({
  project: { packageName: "klarwerk-website" },
  siteConfig: structuredClone(validSiteConfig),
});

function parse(input) {
  return projectInitializationSchema.safeParse(input);
}

test("valid initialization input is accepted", () => {
  assert.equal(parse(validInput()).success, true);
});

test("missing required fields are rejected", () => {
  const input = validInput();
  delete input.siteConfig.site.name;
  assert.equal(parse(input).success, false);
});

test("invalid URL is rejected", () => {
  const input = validInput();
  input.siteConfig.site.url = "not-a-url";
  assert.equal(parse(input).success, false);
});

test("invalid email is rejected", () => {
  const input = validInput();
  input.siteConfig.contact.email = "kontakt";
  assert.equal(parse(input).success, false);
});

test("address is optional and accepted when complete", () => {
  const withoutAddress = validInput();
  assert.equal(parse(withoutAddress).success, true);

  const withAddress = validInput();
  withAddress.siteConfig.address = {
    street: "Hauptstrasse 1",
    postalCode: "12345",
    city: "Musterstadt",
    country: "Deutschland",
  };
  assert.equal(parse(withAddress).success, true);
});

test("unknown fields are rejected", () => {
  const input = validInput();
  input.siteConfig.unexpected = true;
  assert.equal(parse(input).success, false);
});

test("demo and blueprint markers are rejected", () => {
  const input = validInput();
  input.project.packageName = "baumpflege-busse-website";
  input.siteConfig.site.url = "https://www.baumpflege-busse.de";
  input.siteConfig.contact.email = "baumpflege-busse@gmx.net";
  input.siteConfig.contact.phone = "+491778998813";
  assert.equal(parse(input).success, false);
});

test("placeholder checker source keeps customer markers outside generic rules", async () => {
  const checker = await readFile(path.join(root, "scripts/check-placeholders.mjs"), "utf8");
  assert.equal(checker.includes("baumpflege-busse"), false);
  assert.equal(checker.includes("www.baumpflege-busse.de"), false);
});

test("init preview does not change files", async () => {
  const repo = await createTempRepo();
  const beforeSite = await readFile(path.join(repo, "src/config/site.ts"), "utf8");
  const beforePackage = await readFile(path.join(repo, "package.json"), "utf8");
  const result = runInit(repo, ["--input", "project-input.json"]);

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Status: Vorschau erfolgreich/);
  assert.equal(await readFile(path.join(repo, "src/config/site.ts"), "utf8"), beforeSite);
  assert.equal(await readFile(path.join(repo, "package.json"), "utf8"), beforePackage);
});

test("init write changes only allowed targets and is idempotent", async () => {
  const repo = await createTempRepo();
  const first = runInit(repo, ["--input", "project-input.json", "--write", "--skip-validation"]);
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /Geaenderte Dateien: src\/config\/site.ts, package.json/);

  const afterSite = await readFile(path.join(repo, "src/config/site.ts"), "utf8");
  const afterPackage = await readFile(path.join(repo, "package.json"), "utf8");
  assert.match(afterSite, /Klarwerk GmbH/);
  assert.match(afterPackage, /"name": "klarwerk-website"/);

  const second = runInit(repo, ["--input", "project-input.json", "--write", "--skip-validation"]);
  assert.equal(second.status, 0, second.stderr);
  assert.match(second.stdout, /Status: Bereits im Zielzustand/);
  assert.equal(await readFile(path.join(repo, "src/config/site.ts"), "utf8"), afterSite);
  assert.equal(await readFile(path.join(repo, "package.json"), "utf8"), afterPackage);
});

test("init force protects individualized targets", async () => {
  const repo = await createTempRepo({ individualized: true });
  const blocked = runInit(repo, ["--input", "project-input.json", "--write", "--skip-validation"]);
  assert.notEqual(blocked.status, 0);
  assert.match(blocked.stderr, /Schreibvorgang blockiert/);

  const forced = runInit(repo, ["--input", "project-input.json", "--write", "--force", "--skip-validation"]);
  assert.equal(forced.status, 0, forced.stderr);
  assert.match(forced.stdout, /--force verwendet: ja/);
});

test("init write rolls back on failure", async () => {
  const repo = await createTempRepo();
  const beforeSite = await readFile(path.join(repo, "src/config/site.ts"), "utf8");
  const beforePackage = await readFile(path.join(repo, "package.json"), "utf8");
  const result = runInit(repo, ["--input", "project-input.json", "--write", "--force", "--skip-validation"], {
    BLUEPRINT_INIT_TEST_FAIL_AFTER_FIRST_WRITE: "1",
  });

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /wiederhergestellt/);
  assert.equal(await readFile(path.join(repo, "src/config/site.ts"), "utf8"), beforeSite);
  assert.equal(await readFile(path.join(repo, "package.json"), "utf8"), beforePackage);
});

async function createTempRepo(options = {}) {
  await mkdir(tempRootBase, { recursive: true });
  const repo = await mkdtemp(path.join(tempRootBase, "repo-"));
  await mkdir(path.join(repo, "scripts"), { recursive: true });
  await mkdir(path.join(repo, "src/config"), { recursive: true });
  await mkdir(path.join(repo, "src/schemas"), { recursive: true });

  await cp(path.join(root, "scripts/init-project.mjs"), path.join(repo, "scripts/init-project.mjs"));
  await cp(path.join(root, "scripts/check-placeholders.mjs"), path.join(repo, "scripts/check-placeholders.mjs"));
  await cp(path.join(root, "src/config/blueprint-metadata.ts"), path.join(repo, "src/config/blueprint-metadata.ts"));
  await cp(path.join(root, "src/schemas/site-config.ts"), path.join(repo, "src/schemas/site-config.ts"));
  await cp(path.join(root, "src/schemas/project-initialization.ts"), path.join(repo, "src/schemas/project-initialization.ts"));

  const packageJson = {
    name: options.individualized ? "bestehendes-projekt" : "baumpflege-busse-website",
    type: "module",
    scripts: {
      check: "node -e \"process.exit(0)\"",
      build: "node -e \"process.exit(0)\"",
      "check:placeholders": "node -e \"process.exit(0)\"",
      "check:release": "node -e \"process.exit(0)\"",
      "init:project": "node --experimental-strip-types scripts/init-project.mjs",
    },
    dependencies: { zod: "^4.4.3" },
  };

  const siteConfig = options.individualized
    ? { ...validSiteConfig, site: { ...validSiteConfig.site, name: "Bestehendes Projekt" } }
    : {
        ...validSiteConfig,
        site: { ...validSiteConfig.site, name: "Baumpflege Busse GmbH", shortName: "Baumpflege Busse", url: "https://www.baumpflege-busse.de" },
        contact: { email: "baumpflege-busse@gmx.net", phone: "+491778998813", phoneDisplay: "0177 8998813" },
      };

  await writeFile(path.join(repo, "package.json"), `${JSON.stringify(packageJson, null, 2)}\n`, "utf8");
  await writeFile(
    path.join(repo, "src/config/site.ts"),
    `import { siteConfigSchema } from "../schemas/site-config.ts";\n\nexport const siteConfig = siteConfigSchema.parse(${JSON.stringify(siteConfig, null, 2)});\n`,
    "utf8",
  );
  await writeFile(path.join(repo, "project-input.json"), `${JSON.stringify(validInput(), null, 2)}\n`, "utf8");

  return repo;
}

function runInit(repo, args, env = {}) {
  return spawnSync(process.execPath, ["--experimental-strip-types", "scripts/init-project.mjs", ...args], {
    cwd: repo,
    encoding: "utf8",
    env: { ...process.env, ...env },
  });
}

test.after(async () => {
  await rm(tempRootBase, { recursive: true, force: true });
});

