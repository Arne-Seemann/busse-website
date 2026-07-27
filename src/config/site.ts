import { siteConfigSchema } from "../schemas/site-config";

export const siteConfig = siteConfigSchema.parse({
  site: {
    name: "Baumpflege Busse GmbH",
    shortName: "Baumpflege Busse",
    description:
      "Baumpflege Busse GmbH in Porta Westfalica: fachgerechte Baumpflege, Baumfaellungen, Beratung, Landschaftspflege und Hilfe bei Sturmschaeden.",
    locale: "de-DE",
    url: "https://www.baumpflege-busse.de",
  },
  business: {
    legalName: "Baumpflege Busse GmbH",
    tagline: "Fachgerechte Baumpflege aus Porta Westfalica.",
    representative: "Tristan Busse",
  },
  contact: {
    email: "baumpflege-busse@gmx.net",
    phone: "+491778998813",
    phoneDisplay: "0177 8998813",
  },
  address: {
    street: "Eisberger Straße 209",
    postalCode: "32457",
    city: "Porta Westfalica",
    country: "Deutschland",
  },
  navigation: [
    {
      label: "Startseite",
      href: "/",
    },
    {
      label: "Leistungen",
      href: "/leistungen",
    },
    {
      label: "Über uns",
      href: "/#ueber-uns",
    },
    {
      label: "Kontakt",
      href: "/#kontakt",
    },
  ],
  defaultCta: {
    label: "Anfrage stellen",
    href: "/#kontakt",
  },
});