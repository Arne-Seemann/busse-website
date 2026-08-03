import { z } from "zod";

import { blueprintMetadata } from "../config/blueprint-metadata.ts";
import { siteConfigSchema } from "./site-config.ts";

const blockedPackageNames = new Set<string>(blueprintMetadata.demoMarkers.packageNames);
const blockedSiteNames = new Set<string>(blueprintMetadata.demoMarkers.siteNames);
const blockedEmails = new Set(blueprintMetadata.demoMarkers.emails.map((email) => email.toLowerCase()));
const blockedDomains = new Set(blueprintMetadata.demoMarkers.domains.map((domain) => domain.toLowerCase()));
const blockedPhoneValues = new Set(blueprintMetadata.demoMarkers.phones.map((phone) => normalizePhonePlaceholderValue(phone)));

function normalizePhonePlaceholderValue(value: string) {
  const trimmedValue = value.trim();
  const hasLeadingPlus = trimmedValue.startsWith("+");
  const digits = trimmedValue.replace(/\D/g, "");

  return `${hasLeadingPlus ? "+" : ""}${digits}`;
}

function getUrlHostname(value: string | undefined) {
  if (!value) {
    return undefined;
  }

  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return undefined;
  }
}

export const projectMetadataSchema = z
  .object({
    packageName: z
      .string()
      .trim()
      .min(1, { message: "Package name must not be empty." })
      .max(214, { message: "Package name must be 214 characters or fewer." })
      .regex(/^(?!.*--)[a-z0-9]+(?:-[a-z0-9]+)*$/, {
        message:
          "Package name must be unscoped, lowercase, and contain only letters, digits, and single hyphens.",
      })
      .refine((value) => !blockedPackageNames.has(value), {
        message: "Package name must replace the Blueprint or demo package name.",
      }),
  })
  .strict();

export const projectInitializationSchema = z
  .object({
    project: projectMetadataSchema,
    siteConfig: siteConfigSchema,
  })
  .strict()
  .superRefine((value, ctx) => {
    if (blockedSiteNames.has(value.siteConfig.site.name)) {
      ctx.addIssue({
        code: "custom",
        path: ["siteConfig", "site", "name"],
        message: "Site name must replace the Blueprint or demo name.",
      });
    }

    if (value.siteConfig.site.shortName && blockedSiteNames.has(value.siteConfig.site.shortName)) {
      ctx.addIssue({
        code: "custom",
        path: ["siteConfig", "site", "shortName"],
        message: "Site short name must replace the Blueprint or demo name.",
      });
    }

    const siteHostname = getUrlHostname(value.siteConfig.site.url);

    if (siteHostname && blockedDomains.has(siteHostname)) {
      ctx.addIssue({
        code: "custom",
        path: ["siteConfig", "site", "url"],
        message: "Site URL must replace the Blueprint or demo domain.",
      });
    }

    if (value.siteConfig.contact.email && blockedEmails.has(value.siteConfig.contact.email.toLowerCase())) {
      ctx.addIssue({
        code: "custom",
        path: ["siteConfig", "contact", "email"],
        message: "Contact email must replace the Blueprint or demo email address.",
      });
    }

    const phoneFields: Array<{
      path: Array<string | number>;
      value: string | undefined;
    }> = [
      {
        path: ["siteConfig", "contact", "phone"],
        value: value.siteConfig.contact.phone,
      },
      {
        path: ["siteConfig", "contact", "phoneDisplay"],
        value: value.siteConfig.contact.phoneDisplay,
      },
    ];

    for (const field of phoneFields) {
      if (field.value && blockedPhoneValues.has(normalizePhonePlaceholderValue(field.value))) {
        ctx.addIssue({
          code: "custom",
          path: field.path,
          message: "Phone value must replace the Blueprint or demo phone number.",
        });
      }
    }

    const seenNavigationEntries = new Map<string, number>();

    value.siteConfig.navigation.forEach((navigationEntry, index) => {
      const navigationKey = `${navigationEntry.label}\u0000${navigationEntry.href}`;
      const previousIndex = seenNavigationEntries.get(navigationKey);

      if (previousIndex !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["siteConfig", "navigation", index],
          message: `Navigation entry duplicates entry at index ${previousIndex}.`,
        });
      }

      seenNavigationEntries.set(navigationKey, index);
    });
  });

export type ProjectMetadata = z.infer<typeof projectMetadataSchema>;
export type ProjectInitializationInput = z.infer<typeof projectInitializationSchema>;
