import { z } from "zod";

import { siteConfigSchema } from "./site-config.ts";

const blockedPackageNames = new Set([
  "baumpflege-website",
  "website-blueprint",
]);

const blockedSiteNames = new Set([["Website", "Blueprint"].join(" ")]);
const blockedEmails = new Set([["kontakt", "example.com"].join("@")]);

const blueprintPhoneCountryPrefix = "+49";
const blueprintPhoneLocalPart = "000000000";
const blockedPhoneValues = new Set([
  `${blueprintPhoneCountryPrefix}${blueprintPhoneLocalPart}`,
]);

const normalizePhonePlaceholderValue = (value: string) => {
  const trimmedValue = value.trim();
  const hasLeadingPlus = trimmedValue.startsWith("+");
  const digits = trimmedValue.replace(/\D/g, "");

  return `${hasLeadingPlus ? "+" : ""}${digits}`;
};

export const projectMetadataSchema = z.object({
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
      message: "Package name must replace the Blueprint demo package name.",
    }),
});

export const projectInitializationSchema = z
  .object({
    project: projectMetadataSchema,
    siteConfig: siteConfigSchema,
  })
  .superRefine((value, ctx) => {
    if (blockedSiteNames.has(value.siteConfig.site.name)) {
      ctx.addIssue({
        code: "custom",
        path: ["siteConfig", "site", "name"],
        message: "Site name must replace the Blueprint demo name.",
      });
    }

    if (blockedEmails.has(value.siteConfig.contact.email.toLowerCase())) {
      ctx.addIssue({
        code: "custom",
        path: ["siteConfig", "contact", "email"],
        message:
          "Contact email must replace the Blueprint demo email address.",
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
      if (
        field.value &&
        blockedPhoneValues.has(normalizePhonePlaceholderValue(field.value))
      ) {
        ctx.addIssue({
          code: "custom",
          path: field.path,
          message: "Phone value must replace the Blueprint demo phone number.",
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
export type ProjectInitializationInput = z.infer<
  typeof projectInitializationSchema
>;
