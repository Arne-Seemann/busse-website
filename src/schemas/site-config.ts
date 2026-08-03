import { z } from "zod";

const requiredText = z.string().trim().min(1);
const optionalText = z.string().trim().min(1).optional();

const emailSchema = requiredText.refine((value) => z.email().safeParse(value).success, {
  message: "Email must be a valid email address.",
});

const absoluteUrlSchema = requiredText.refine((value) => z.url().safeParse(value).success, {
  message: "URL must be a valid absolute URL.",
});

const absolutePathSchema = requiredText.regex(/^\/[\w./-]+$/, {
  message: "Path must be an absolute site path.",
});

const hexColorSchema = requiredText.regex(/^#[0-9a-fA-F]{6}$/, {
  message: "Color must be a six-digit hex value.",
});

const linkTargetSchema = requiredText.refine(
  (value) => {
    if (value.startsWith("/") || value.startsWith("#")) {
      return true;
    }

    if (value.startsWith("mailto:") || value.startsWith("tel:")) {
      return value.length > 7;
    }

    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  },
  { message: "Link target must be an internal path, hash, mailto, tel, or absolute HTTP(S) URL." },
);

const phoneSchema = requiredText.regex(/^[+\d\s()\/-]+$/, {
  message: "Phone numbers may contain digits, +, spaces, parentheses, hyphens, and slashes.",
});

const linkSchema = z
  .object({
    label: requiredText,
    href: linkTargetSchema,
  })
  .strict();

export const siteConfigSchema = z
  .object({
    site: z
      .object({
        name: requiredText,
        shortName: optionalText,
        description: requiredText,
        locale: requiredText.regex(/^[a-z]{2}(?:-[A-Z]{2})?$/, {
          message: "Locale must use a plausible value such as de or de-DE.",
        }),
        url: absoluteUrlSchema,
      })
      .strict(),
    seo: z
      .object({
        defaultTitle: requiredText,
        titleTemplate: requiredText.includes("%s", {
          message: "Title template must contain %s as page title placeholder.",
        }),
        defaultDescription: requiredText,
        defaultOgImage: absolutePathSchema,
        themeColor: hexColorSchema,
        robotsDefault: requiredText,
        ogLocale: requiredText.regex(/^[a-z]{2}_[A-Z]{2}$/, {
          message: "Open Graph locale must use values such as de_DE.",
        }),
        manifest: z
          .object({
            display: z.enum(["browser", "standalone", "minimal-ui", "fullscreen"]),
            backgroundColor: hexColorSchema,
            icons: z
              .array(
                z
                  .object({
                    src: absolutePathSchema,
                    sizes: requiredText,
                    type: requiredText,
                  })
                  .strict(),
              )
              .min(1),
          })
          .strict(),
      })
      .strict(),
    business: z
      .object({
        legalName: optionalText,
        tagline: optionalText,
        representative: optionalText,
        profile: z
          .object({
            structuredData: z
              .object({
                enabled: z.boolean(),
                type: z.enum(["Organization", "LocalBusiness"]).default("Organization"),
                areaServed: optionalText,
                logoPath: absolutePathSchema.optional(),
              })
              .strict()
              .optional(),
          })
          .strict()
          .optional(),
      })
      .strict()
      .optional(),
    contact: z
      .object({
        email: emailSchema.optional(),
        phone: phoneSchema.optional(),
        phoneDisplay: optionalText,
      })
      .strict()
      .superRefine((value, ctx) => {
        if (!value.email && !value.phone) {
          ctx.addIssue({
            code: "custom",
            path: ["email"],
            message: "Contact must include at least an email address or a phone number.",
          });
        }

        if (value.phoneDisplay && !value.phone) {
          ctx.addIssue({
            code: "custom",
            path: ["phoneDisplay"],
            message: "Phone display may only be set when phone is set.",
          });
        }
      }),
    address: z
      .object({
        street: optionalText,
        postalCode: optionalText,
        city: optionalText,
        region: optionalText,
        country: requiredText,
      })
      .strict()
      .optional(),
    navigation: z.array(linkSchema).min(1),
    defaultCta: linkSchema,
    header: z
      .object({
        showNavigation: z.boolean().optional(),
        showDefaultCta: z.boolean().optional(),
        contactLink: z
          .object({
            enabled: z.boolean(),
            type: z.enum(["phone", "email"]),
            label: optionalText,
          })
          .strict()
          .optional(),
      })
      .strict()
      .optional(),
    footer: z
      .object({
        description: optionalText,
        navigationLabel: optionalText,
        contactLabel: optionalText,
        legalLinks: z.array(linkSchema).optional(),
      })
      .strict()
      .optional(),
    features: z
      .object({
        motion: z.boolean().optional(),
      })
      .strict()
      .optional(),
  })
  .strict();

export type SiteConfig = z.infer<typeof siteConfigSchema>;
