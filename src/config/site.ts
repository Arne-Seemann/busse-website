import { siteConfigSchema } from "../schemas/site-config";

export const siteConfig = siteConfigSchema.parse({
  "site": {
    "name": "Baumpflege Busse",
    "shortName": "Busse",
    "description": "Professionelle Baumpflege und Baumarbeiten.",
    "locale": "de-DE",
    "url": "https://example.org"
  },
  "business": {
    "legalName": "Baumpflege Busse",
    "tagline": "Fiktive Leistungen, klar praesentiert."
  },
  "contact": {
    "email": "web@example.org",
    "phone": "+491234567890",
    "phoneDisplay": "+49 1234 567890"
  },
  "navigation": [
    {
      "label": "Leistungen",
      "href": "#leistungen"
    },
    {
      "label": "Kontakt",
      "href": "#kontakt"
    }
  ],
  "defaultCta": {
    "label": "Kontakt aufnehmen",
    "href": "#kontakt"
  }
});
