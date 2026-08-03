import { services } from "./services";

export type MachineryCategory =
  | "height-access-tree-care"
  | "earth-root-work"
  | "chipping-processing"
  | "transport-logistics"
  | "chainsaws-forestry"
  | "traffic-small-equipment";

export interface MachineryImage {
  src: string;
  alt: string;
}

export interface MachineryItem {
  id: string;
  name: string;
  category: MachineryCategory;
  shortDescription: string;
  description: string;
  highlights: string[];
  image: MachineryImage;
  technicalDetails?: string[];
  relatedServiceSlugs?: string[];
  verificationRequired: string[];
  featured?: boolean;
}

export interface MachineryCategoryGroup {
  id: MachineryCategory;
  title: string;
  description: string;
  items: MachineryItem[];
}

const machineryImagePath = (id: string) => `/images/machinery/${id}-placeholder.svg`;

export const machineryItems = [
  {
    id: "hubarbeitsbuehne",
    name: "Ruthmann Hubsteiger beziehungsweise Hubarbeitsbuehne",
    category: "height-access-tree-care",
    shortDescription: "Hubarbeitsbuehne für Baumarbeiten mit hoeherem Arbeitsbereich.",
    description:
      "Die dokumentierte Ruthmann Hubarbeitsbuehne unterstützt Arbeiten, bei denen ein stabiler Hoehenzugang sinnvoll ist. Sie wird je nach Standort, Aufgabe und Zugänglichkeit gegen andere Arbeitsverfahren abgewogen.",
    highlights: ["Hoehenzugang für Baumpflege und Fällarbeiten", "Alternative oder Ergänzung zu anderen Arbeitsverfahren"],
    image: {
      src: machineryImagePath("hubarbeitsbuehne"),
      alt: "Neutraler Platzhalter für eine Hubarbeitsbuehne im Maschinenpark",
    },
    technicalDetails: ["laut dokumentierter Quelle bis 23 m"],
    relatedServiceSlugs: ["baumfaellungen-und-baumpflege", "sturmschadenservice"],
    verificationRequired: ["Modell Ruthmann Hubsteiger", "Arbeitshoehe bis 23 m"],
    featured: true,
  },
  {
    id: "stubbenfraese",
    name: "FSI Stubbenfraese",
    category: "earth-root-work",
    shortDescription: "Stubbenfraese für Arbeiten an Baumstümpfen und Wurzelbereichen.",
    description:
      "Die FSI Stubbenfraese ist für die Bearbeitung von Baumstümpfen dokumentiert. Sie gehoert zu den Geräten, die nach Fällungen oder bei Standortvorbereitung relevant sein können.",
    highlights: ["Bearbeitung von Baumstümpfen", "Bezug zu Fällarbeiten und Bodenarbeiten"],
    image: {
      src: machineryImagePath("stubbenfraese"),
      alt: "Neutraler Platzhalter für eine Stubbenfraese im Maschinenpark",
    },
    relatedServiceSlugs: ["boden-und-erdarbeiten", "baumfaellungen-und-baumpflege"],
    verificationRequired: ["Modell FSI Stubbenfraese", "aktueller Einsatzumfang"],
    featured: true,
  },
  {
    id: "allrad-sprinter",
    name: "Allrad-Sprinter und Kippanhaenger",
    category: "transport-logistics",
    shortDescription: "Transporttechnik für Material, Schnittgut und Arbeiten auf unterschiedlich erreichbaren Grundstücken.",
    description:
      "Allrad-Sprinter und Kippanhaenger sind als Teil des Fuhrparks dokumentiert. Sie unterstuetzen Transport, Abfuhr und logistische Ablaufe rund um Baum- und Erdarbeiten.",
    highlights: ["Transport und Abfuhr", "Unterstuetzung bei unterschiedlichen Zugängen"],
    image: {
      src: machineryImagePath("allrad-sprinter"),
      alt: "Neutraler Platzhalter für Allrad-Sprinter und Kippanhaenger",
    },
    relatedServiceSlugs: ["baumfaellungen-und-baumpflege", "landschaftspflege", "sturmschadenservice"],
    verificationRequired: ["Fahrzeugbestand Allrad-Sprinter und Kippanhaenger"],
  },
  {
    id: "minibagger",
    name: "Kubota Minibagger mit Anbaugeraeten",
    category: "earth-root-work",
    shortDescription: "Minibagger mit dokumentierten Anbaugeraeten für Erd-, Wurzel- und Standortarbeiten.",
    description:
      "Der Kubota Minibagger ist mit DMS Sortiergreifer, Westtech Woodcracker, Roderechen, Kegelspalter und Loeffeln dokumentiert. Er wird im Kontext von Bodenarbeiten, Wurzelarbeiten und vorbereitenden Arbeiten eingeordnet.",
    highlights: ["DMS Sortiergreifer", "Westtech Woodcracker", "Roderechen", "Kegelspalter", "Loeffel"],
    image: {
      src: machineryImagePath("minibagger"),
      alt: "Neutraler Platzhalter für einen Minibagger mit Anbaugeraeten",
    },
    technicalDetails: ["Westtech Woodcracker laut dokumentierter Quelle bis ca. 20 cm"],
    relatedServiceSlugs: ["boden-und-erdarbeiten", "baumfaellungen-und-baumpflege", "zaunbau"],
    verificationRequired: ["Kubota Minibagger", "alle Anbaugeraete", "Westtech-Leistungsangabe bis ca. 20 cm"],
    featured: true,
  },
  {
    id: "heizohack",
    name: "Heizohack HM 6-300 VM",
    category: "chipping-processing",
    shortDescription: "Dokumentierter Grosshaecksler für die Aufbereitung von Holzmaterial.",
    description:
      "Der Heizohack HM 6-300 VM ist als Haecksler im Maschinenpark dokumentiert. Er steht im inhaltlichen Zusammenhang mit Häckselarbeiten und der Herstellung beziehungsweise Bereitstellung von Hackschnitzeln.",
    highlights: ["Aufbereitung von Holzmaterial", "Bezug zu Hackschnitzeln"],
    image: {
      src: machineryImagePath("heizohack"),
      alt: "Neutraler Platzhalter für einen Heizohack Haecksler",
    },
    technicalDetails: ["laut dokumentierter Quelle bis 35 cm"],
    relatedServiceSlugs: ["hackschnitzel", "landschaftspflege", "baumfaellungen-und-baumpflege"],
    verificationRequired: ["Modell Heizohack HM 6-300 VM", "Durchmesserangabe bis 35 cm", "aktueller Einsatzumfang"],
    featured: true,
  },
  {
    id: "raupenhaecksler",
    name: "GreenMech Raupenhaecksler",
    category: "chipping-processing",
    shortDescription: "Raupenhaecksler für Häckselarbeiten nach Standort und Zugänglichkeit.",
    description:
      "Der GreenMech Raupenhaecksler ist als Häckseltechnik dokumentiert. Durch die Raupenbauweise wird er als Option für geeignete Einsatzorte eingeordnet, ohne eine Verfügbarkeit oder Machbarkeit pauschal zu versprechen.",
    highlights: ["Häckselarbeiten vor Ort", "Einsatz nach Zugänglichkeit und Untergrund"],
    image: {
      src: machineryImagePath("raupenhaecksler"),
      alt: "Neutraler Platzhalter für einen Raupenhaecksler",
    },
    technicalDetails: ["laut dokumentierter Quelle bis 22 cm"],
    relatedServiceSlugs: ["hackschnitzel", "landschaftspflege", "sturmschadenservice"],
    verificationRequired: ["Modell GreenMech Raupenhaecksler", "Durchmesserangabe bis 22 cm"],
    featured: true,
  },
  {
    id: "haecksler-profi",
    name: "Haecksler-Profi",
    category: "chipping-processing",
    shortDescription: "Ergänzende Häckseltechnik für Schnittgut und Holzmaterial.",
    description:
      "Der Haecksler-Profi ist als weitere Häckseltechnik dokumentiert. Konkrete Leistungsdaten sind in der Migrationsmatrix nicht festgehalten und werden deshalb nicht ergänzt.",
    highlights: ["Häckseln von Schnittgut", "Ergänzung zu weiterer Häckseltechnik"],
    image: {
      src: machineryImagePath("haecksler-profi"),
      alt: "Neutraler Platzhalter für ergänzende Häckseltechnik",
    },
    relatedServiceSlugs: ["hackschnitzel", "landschaftspflege"],
    verificationRequired: ["Bezeichnung Haecksler-Profi", "aktueller Einsatzumfang"],
  },
  {
    id: "remarc",
    name: "Remarc LS EPS",
    category: "traffic-small-equipment",
    shortDescription: "Dokumentiertes Gerät mit Sauggarnitur für ergänzende Arbeiten.",
    description:
      "Der Remarc LS EPS ist in der dokumentierten Maschinenliste enthalten. Die Migrationsmatrix nennt eine Sauggarnitur, weitere Einsatzdetails werden nicht ergänzt.",
    highlights: ["ergänzende Ausrüstung", "Sauggarnitur laut dokumentierter Quelle"],
    image: {
      src: machineryImagePath("remarc"),
      alt: "Neutraler Platzhalter für Remarc LS EPS Ausrüstung",
    },
    technicalDetails: ["laut dokumentierter Quelle 9 m Sauggarnitur"],
    relatedServiceSlugs: ["landschaftspflege"],
    verificationRequired: ["Modell Remarc LS EPS", "Angabe 9 m Sauggarnitur"],
  },
  {
    id: "motorsaegen",
    name: "Motorsägen von Husqvarna und Stihl",
    category: "chainsaws-forestry",
    shortDescription: "Motorsägen und forstliche Ausrüstung für Baum- und Forstarbeiten.",
    description:
      "Motorsägen von Husqvarna und Stihl sind als Teil der Ausrüstung dokumentiert. Marken werden hier nur als Quellangabe wiedergegeben, ohne Markenbeziehung oder Verfügbarkeit zu behaupten.",
    highlights: ["Baumarbeiten und Forstarbeiten", "Bezug zu Motorsägen-Lehrgängen"],
    image: {
      src: machineryImagePath("motorsaegen"),
      alt: "Neutraler Platzhalter für Motorsägen und Forstausrüstung",
    },
    relatedServiceSlugs: ["baumfaellungen-und-baumpflege", "motorsaegen-lehrgaenge"],
    verificationRequired: ["Markenangaben Husqvarna und Stihl", "aktueller Sägenbestand"],
  },
  {
    id: "spillwinde",
    name: "Nordforest Spillwinde",
    category: "chainsaws-forestry",
    shortDescription: "Spillwinde als ergänzende forstliche Ausrüstung.",
    description:
      "Die Nordforest Spillwinde ist als Ausrüstung im Maschinenpark dokumentiert. Konkrete Zugkraefte oder technische Leistungsdaten werden nicht genannt und deshalb nicht ergänzt.",
    highlights: ["Forstliche Ausrüstung", "Unterstuetzung nach konkreter Aufgabenstellung"],
    image: {
      src: machineryImagePath("spillwinde"),
      alt: "Neutraler Platzhalter für eine Spillwinde",
    },
    relatedServiceSlugs: ["baumfaellungen-und-baumpflege", "beratung"],
    verificationRequired: ["Modell Nordforest Spillwinde", "aktueller Einsatzumfang"],
  },
  {
    id: "verkehrssicherung",
    name: "Verkehrssicherungsanhaenger",
    category: "traffic-small-equipment",
    shortDescription: "Ausrüstung für die Absicherung von Arbeiten nach Situation vor Ort.",
    description:
      "Ein Verkehrssicherungsanhaenger ist als Teil der Ausrüstung dokumentiert. Er wird sachlich im Zusammenhang mit Arbeiten eingeordnet, bei denen Verkehrs- oder Umfeldsicherung zu beachten ist.",
    highlights: ["Absicherung nach Aufgabenstellung", "Bezug zu Baumpflege, Fällungen und Sturmschäden"],
    image: {
      src: machineryImagePath("verkehrssicherung"),
      alt: "Neutraler Platzhalter für Verkehrssicherungsausrüstung",
    },
    relatedServiceSlugs: ["baumfaellungen-und-baumpflege", "sturmschadenservice"],
    verificationRequired: ["Verkehrssicherungsanhaenger", "aktueller Ausrüstungsumfang"],
  },
  {
    id: "kleingeraete",
    name: "Ergänzende Kleingeraete und Ausrüstung",
    category: "traffic-small-equipment",
    shortDescription: "Weitere dokumentierte Ausrüstung für Baum-, Pflege- und Begleitarbeiten.",
    description:
      "Ergänzende Kleingeraete und Ausrüstung sind in der alten Maschinenparkseite zusammenfassend dokumentiert. Einzelne Modelle oder Leistungsdaten werden nicht ergänzt.",
    highlights: ["Ergänzende Ausrüstung", "Unterstuetzung je nach Aufgabe"],
    image: {
      src: machineryImagePath("kleingeraete"),
      alt: "Neutraler Platzhalter für Kleingeraete und Ausrüstung",
    },
    relatedServiceSlugs: ["landschaftspflege", "hecken-und-formschnitt", "baumfaellungen-und-baumpflege"],
    verificationRequired: ["konkreter Umfang der Kleingeraete und Ausrüstung"],
  },
] satisfies MachineryItem[];

export const machineryCategoryMeta = {
  "height-access-tree-care": {
    title: "Hoehenzugang und Baumpflege",
    description: "Technik für Baumarbeiten mit besonderem Hoehenzugang oder erhoehten Anforderungen an die Ausführung.",
  },
  "earth-root-work": {
    title: "Erd- und Wurzelarbeiten",
    description: "Maschinen und Anbaugeraete für Stubben, Wurzeln, Bodenarbeiten und Standortvorbereitung.",
  },
  "chipping-processing": {
    title: "Häckseln und Aufbereitung",
    description: "Häckseltechnik für Schnittgut und Holzmaterial im Zusammenhang mit Pflege-, Faell- und Aufbereitungsarbeiten.",
  },
  "transport-logistics": {
    title: "Transport und Logistik",
    description: "Fahrzeuge und Anhaenger für Material, Abfuhr und Einsatzlogistik.",
  },
  "chainsaws-forestry": {
    title: "Motorsägen und Forstausrüstung",
    description: "Forstliche Ausrüstung für Baumarbeiten, Forstarbeiten und ergänzende Sicherungsaufgaben.",
  },
  "traffic-small-equipment": {
    title: "Verkehrssicherung und Kleingeraete",
    description: "Ergänzende Ausrüstung für Absicherung, Pflege und Begleitarbeiten.",
  },
} satisfies Record<MachineryCategory, { title: string; description: string }>;

const categoryOrder: MachineryCategory[] = [
  "height-access-tree-care",
  "earth-root-work",
  "chipping-processing",
  "transport-logistics",
  "chainsaws-forestry",
  "traffic-small-equipment",
];

const expectedMachineryIds = [
  "hubarbeitsbuehne",
  "stubbenfraese",
  "allrad-sprinter",
  "minibagger",
  "heizohack",
  "raupenhaecksler",
  "haecksler-profi",
  "remarc",
  "motorsaegen",
  "spillwinde",
  "verkehrssicherung",
  "kleingeraete",
] as const;

const isNonEmpty = (value: string) => value.trim().length > 0;

const validateMachinery = (items: readonly MachineryItem[]) => {
  const ids = new Set<string>();
  const expectedIdSet = new Set<string>(expectedMachineryIds);
  const serviceSlugSet = new Set(services.map((service) => service.slug));

  if (items.length !== expectedMachineryIds.length) {
    throw new Error(`Expected exactly ${expectedMachineryIds.length} machinery items, found ${items.length}.`);
  }

  for (const id of expectedMachineryIds) {
    if (!items.some((item) => item.id === id)) {
      throw new Error(`Missing required machinery item "${id}".`);
    }
  }

  for (const item of items) {
    const label = item.id || item.name || "unknown machinery item";

    if (!isNonEmpty(item.id)) throw new Error(`Machinery item "${label}" requires a non-empty id.`);
    if (ids.has(item.id)) throw new Error(`Duplicate machinery id "${item.id}".`);
    if (!expectedIdSet.has(item.id)) throw new Error(`Unexpected machinery id "${item.id}".`);
    ids.add(item.id);

    if (!isNonEmpty(item.name)) throw new Error(`Machinery item "${label}" requires a non-empty name.`);
    if (!isNonEmpty(item.shortDescription)) throw new Error(`Machinery item "${label}" requires a non-empty short description.`);
    if (!isNonEmpty(item.description)) throw new Error(`Machinery item "${label}" requires a non-empty description.`);
    if (!isNonEmpty(item.image.src)) throw new Error(`Machinery item "${label}" requires a non-empty image src.`);
    if (!isNonEmpty(item.image.alt)) throw new Error(`Machinery item "${label}" requires a non-empty image alt text.`);
    if (!Array.isArray(item.highlights) || item.highlights.length === 0) {
      throw new Error(`Machinery item "${label}" requires at least one highlight.`);
    }
    if (!Array.isArray(item.verificationRequired) || item.verificationRequired.length === 0) {
      throw new Error(`Machinery item "${label}" requires verification notes.`);
    }

    for (const slug of item.relatedServiceSlugs ?? []) {
      if (!serviceSlugSet.has(slug)) {
        throw new Error(`Machinery item "${label}" references unknown service slug "${slug}".`);
      }
    }
  }
};

validateMachinery(machineryItems);

export const featuredMachinery = machineryItems.filter((item) => item.featured);

export const machineryGroups = categoryOrder
  .map((category) => ({
    id: category,
    title: machineryCategoryMeta[category].title,
    description: machineryCategoryMeta[category].description,
    items: machineryItems.filter((item) => item.category === category),
  }))
  .filter((group) => group.items.length > 0) satisfies MachineryCategoryGroup[];
