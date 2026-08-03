import { services } from "./services";

export interface PartnerImage {
  src: string;
  alt: string;
}

export interface Partner {
  id: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  description: string[];
  collaboration: string[];
  services: string[];
  qualifications?: string[];
  externalUrl?: string;
  logo: PartnerImage;
  image: PartnerImage;
  verificationRequired: string[];
}

export const partners = [
  {
    id: "forstservice-wollbrink",
    name: "Forstservice Wollbrink",
    eyebrow: "Forstservice und Holzverarbeitung",
    shortDescription:
      "Dokumentierter Partner für Forstservice, Rückearbeiten, Holzaufarbeitung und die Weiterverarbeitung von Holz zu Brennholz oder Hackschnitzeln.",
    description: [
      "Die alte Partnerseite stellt Forstservice Wollbrink als Partner von Baumpflege Busse dar. Im Mittelpunkt steht die Zusammenarbeit bei nachhaltiger Waldbewirtschaftung, ganzheitlicher Baumfällung und der sinnvollen Weiterverarbeitung von Holz.",
      "Anfallendes Holz wird in der dokumentierten Inhaltsgrundlage nicht nur als Abfall betrachtet, sondern kann je nach Situation weiter zu Brennholz oder Hackschnitzeln verarbeitet werden.",
    ],
    collaboration: [
      "Rückearbeiten mit Funkraupe",
      "Brennholz-Aufarbeitung mit mobilem Sägespaltautomat",
      "Brennholz-Verkauf",
      "Wurzelstockfraese",
      "Weiterverarbeitung zu Brennholz und Hackschnitzeln",
    ],
    services: ["beratung", "baumfaellungen-und-baumpflege", "brennholz", "hackschnitzel", "boden-und-erdarbeiten"],
    qualifications: ["RAL-GZ 224/1 Holzernte", "RAL-GZ 224/2 Holzruecken"],
    logo: {
      src: "/images/partners/forstservice-wollbrink-placeholder.svg",
      alt: "Neutraler Logo-Platzhalter für Forstservice Wollbrink",
    },
    image: {
      src: "/images/partners/forstservice-wollbrink-placeholder.svg",
      alt: "Neutraler Platzhalter für Forstservice Wollbrink und forstliche Zusammenarbeit",
    },
    verificationRequired: [
      "aktuelle Partnerbeziehung zu Forstservice Wollbrink",
      "RAL-GZ 224/1 Holzernte",
      "RAL-GZ 224/2 Holzruecken",
      "externe URL vor Veröffentlichung bestätigen",
    ],
  },
] satisfies Partner[];

const expectedPartnerIds = ["forstservice-wollbrink"] as const;
const isNonEmpty = (value: string) => value.trim().length > 0;

const validatePartners = (items: readonly Partner[]) => {
  const ids = new Set<string>();
  const expectedIdSet = new Set<string>(expectedPartnerIds);
  const serviceSlugSet = new Set(services.map((service) => service.slug));

  if (items.length !== expectedPartnerIds.length) {
    throw new Error(`Expected exactly ${expectedPartnerIds.length} partners, found ${items.length}.`);
  }

  for (const id of expectedPartnerIds) {
    if (!items.some((partner) => partner.id === id)) {
      throw new Error(`Missing required partner "${id}".`);
    }
  }

  for (const partner of items) {
    const label = partner.id || partner.name || "unknown partner";

    if (!isNonEmpty(partner.id)) throw new Error(`Partner "${label}" requires a non-empty id.`);
    if (ids.has(partner.id)) throw new Error(`Duplicate partner id "${partner.id}".`);
    if (!expectedIdSet.has(partner.id)) throw new Error(`Unexpected partner id "${partner.id}".`);
    ids.add(partner.id);

    if (!isNonEmpty(partner.name)) throw new Error(`Partner "${label}" requires a non-empty name.`);
    if (!isNonEmpty(partner.shortDescription)) throw new Error(`Partner "${label}" requires a non-empty short description.`);
    if (!Array.isArray(partner.description) || partner.description.length === 0) {
      throw new Error(`Partner "${label}" requires at least one description paragraph.`);
    }
    if (!Array.isArray(partner.collaboration) || partner.collaboration.length === 0) {
      throw new Error(`Partner "${label}" requires collaboration items.`);
    }
    if (!isNonEmpty(partner.logo.src) || !isNonEmpty(partner.logo.alt)) {
      throw new Error(`Partner "${label}" requires logo src and alt text.`);
    }
    if (!isNonEmpty(partner.image.src) || !isNonEmpty(partner.image.alt)) {
      throw new Error(`Partner "${label}" requires image src and alt text.`);
    }
    if (!Array.isArray(partner.verificationRequired) || partner.verificationRequired.length === 0) {
      throw new Error(`Partner "${label}" requires verification notes.`);
    }

    for (const serviceSlug of partner.services) {
      if (!serviceSlugSet.has(serviceSlug)) {
        throw new Error(`Partner "${label}" references unknown service slug "${serviceSlug}".`);
      }
    }
  }
};

validatePartners(partners);

export const primaryPartner = partners[0];
