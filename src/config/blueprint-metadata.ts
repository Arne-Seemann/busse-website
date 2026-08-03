export const blueprintMetadata = {
  packageName: "baumpflege-busse-website",
  displayName: "Website Blueprint",
  demoMarkers: {
    packageNames: ["baumpflege-busse-website", "baumpflege-website", "website-blueprint"],
    siteNames: ["Website Blueprint", "Baumpflege Busse GmbH", "Baumpflege Busse"],
    emails: ["kontakt@example.com", "web@example.org", "baumpflege-busse@gmx.net"],
    phones: ["+49000000000", "+490000000", "+491778998813", "0177 8998813"],
    domains: ["example.com", "example.org", "baumpflege-busse.de", "www.baumpflege-busse.de"],
    legalPlaceholders: [
      "enthaelt noch kein veroeffentlichungsfertiges Impressum",
      "enthaelt noch keine veroeffentlichungsfertige Datenschutzerklaerung",
    ],
    assetPlaceholders: ["placeholder.svg", "-placeholder.svg", "/images/seo/og-default.png"],
    contentTerms: [
      "Baumpflege",
      "Baumfaellung",
      "Baumfaellungen",
      "Sturmschaden",
      "Sturmschaeden",
      "Forst",
      "Porta Westfalica",
      "Tristan Busse",
    ],
  },
  placeholders: {
    siteName: "Website Blueprint",
    email: "kontakt@example.com",
    phone: "+49000000000",
    packageName: "website-blueprint",
  },
  expectedFiles: {
    siteConfig: "src/config/site.ts",
    packageJson: "package.json",
    siteConfigSchema: "src/schemas/site-config.ts",
    projectInitializationSchema: "src/schemas/project-initialization.ts",
    placeholderCheck: "scripts/check-placeholders.mjs",
  },
  allowedInitializationWriteTargets: ["src/config/site.ts", "package.json"],
} as const;

export type BlueprintMetadata = typeof blueprintMetadata;
