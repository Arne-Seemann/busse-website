import { siteConfigSchema } from "../schemas/site-config.ts";

export const siteConfig = siteConfigSchema.parse({
  site: {
    name: "Baumpflege Busse GmbH",
    shortName: "Baumpflege Busse",
    description:
      "Baumpflege Busse GmbH in Porta Westfalica: fachgerechte Baumpflege, Baumfaellungen, Beratung, Landschaftspflege und Hilfe bei Sturmschaeden.",
    locale: "de-DE",
    url: "https://www.baumpflege-busse.de",
  },
  seo: {
    defaultTitle: "Baumpflege Busse GmbH",
    titleTemplate: "%s | Baumpflege Busse GmbH",
    defaultDescription:
      "Baumpflege Busse GmbH in Porta Westfalica: fachgerechte Baumpflege, Baumfaellungen, Beratung, Landschaftspflege und Hilfe bei Sturmschaeden.",
    defaultOgImage: "/images/seo/og-default.png",
    themeColor: "#163f2a",
    robotsDefault: "index, follow",
    ogLocale: "de_DE",
    manifest: {
      display: "browser",
      backgroundColor: "#f5f1e8",
      icons: [
        {
          src: "/icon-192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/icon-512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
  },
  business: {
    legalName: "Baumpflege Busse GmbH",
    tagline: "Fachgerechte Baumpflege aus Porta Westfalica.",
    representative: "Tristan Busse",
    profile: {
      structuredData: {
        enabled: true,
        type: "LocalBusiness",
        areaServed: "Kreis Minden-Luebbecke und Umgebung",
        logoPath: "/favicon.svg",
      },
    },
  },
  contact: {
    email: "baumpflege-busse@gmx.net",
    phone: "+491778998813",
    phoneDisplay: "0177 8998813",
  },
  address: {
    street: "Eisberger Strasse 209",
    postalCode: "32457",
    city: "Porta Westfalica",
    country: "Deutschland",
  },
  navigation: [
    {
      label: "Leistungen",
      href: "/leistungen",
    },
    {
      label: "Ueber uns",
      href: "/ueber-uns",
    },
    {
      label: "Maschinenpark",
      href: "/maschinenpark",
    },
    {
      label: "Partner",
      href: "/partner",
    },
    {
      label: "Karriere",
      href: "/karriere",
    },
  ],
  defaultCta: {
    label: "Projekt anfragen",
    href: "/kontakt",
  },
  header: {
    showNavigation: true,
    showDefaultCta: true,
    contactLink: {
      enabled: true,
      type: "phone",
      label: "24h-Notdienst",
    },
  },
  footer: {
    navigationLabel: "Wichtige Seiten",
    contactLabel: "Kontakt",
    legalLinks: [
      {
        label: "Impressum",
        href: "/impressum",
      },
      {
        label: "Datenschutz",
        href: "/datenschutz",
      },
    ],
  },
  features: {
    motion: true,
  },
});
