import { z } from "zod";

const requiredText = z.string().trim().min(1);
const optionalText = z.string().trim().min(1).optional();

const emailSchema = requiredText.refine((value) => z.email().safeParse(value).success, {
  message: "Email must be a valid email address.",
});

const absoluteUrlSchema = requiredText.refine((value) => z.url().safeParse(value).success, {
  message: "URL must be a valid absolute URL.",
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

export const siteConfigSchema = z.object({
  site: z.object({
    name: requiredText,
    shortName: optionalText,
    description: requiredText,
    locale: requiredText.regex(/^[a-z]{2}(?:-[A-Z]{2})?$/, {
      message: "Locale must use a plausible value such as de or de-DE.",
    }),
    url: absoluteUrlSchema.optional(),
  }),
  business: z.object({
    legalName: optionalText,
    tagline: optionalText,
    representative: optionalText,
  }),
  contact: z.object({
    email: emailSchema,
    phone: phoneSchema,
    phoneDisplay: optionalText,
  }),
  address: z
    .object({
      street: optionalText,
      postalCode: optionalText,
      city: optionalText,
      region: optionalText,
      country: requiredText,
    })
    .optional(),
  navigation: z
    .array(
      z.object({
        label: requiredText,
        href: linkTargetSchema,
      }),
    )
    .min(1),
  defaultCta: z.object({
    label: requiredText,
    href: linkTargetSchema,
  }),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
