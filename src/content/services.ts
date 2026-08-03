export type ServiceCategory = "primary" | "additional";

export interface ServiceImage {
  src: string;
  alt: string;
}

interface BaseServiceSection {
  id?: string;
  title: string;
}

export interface TextServiceSection extends BaseServiceSection {
  type: "text";
  paragraphs: string[];
}

export interface BulletListServiceSection extends BaseServiceSection {
  type: "bulletList";
  intro?: string;
  items: string[];
}

export interface ImageTextServiceSection extends BaseServiceSection {
  type: "imageText";
  text: string;
  image: ServiceImage;
}

export interface NoticeServiceSection extends BaseServiceSection {
  type: "notice";
  text: string;
}

export type ServiceSection =
  | TextServiceSection
  | BulletListServiceSection
  | ImageTextServiceSection
  | NoticeServiceSection;

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  heroImage: string;
  heroImageAlt: string;
  intro: string[];
  sections: ServiceSection[];
  category: ServiceCategory;
  highlights?: string[];
  bullets?: string[];
  notice?: string;
  contactHint?: string;
  relatedServices: string[];
  needsVerification?: string[];
}

const serviceImagePath = (slug: string) => `/images/services/${slug}-placeholder.svg`;

export const services = [
  {
    slug: "baumfaellungen-und-baumpflege",
    title: "Baumfällungen und Baumpflege",
    shortTitle: "Baumpflege und Fällungen",
    eyebrow: "Baumpflege",
    description:
      "Fachgerechte Pflege, Fällung, Sicherung und Kontrolle von Bäumen für private, gewerbliche und kommunale Auftraggeber.",
    seoTitle: "Baumfällungen und Baumpflege",
    seoDescription:
      "Baumpflege Busse übernimmt Baumpflege, Baumfällungen, Baumkontrollen, Kronenpflege, Totholzentfernung und Problembaumfällungen.",
    heroImage: serviceImagePath("baumfaellungen-und-baumpflege"),
    heroImageAlt: "Platzhalter für Baumpflege und Baumfällungen",
    category: "primary",
    intro: [
      "Baumpflege Busse bietet fachgerechte, schonende Pflege, Fällung und Sicherung von Bäumen an. Im Mittelpunkt stehen Baum, Standort, Verkehrssicherheit und eine nachvollziehbare Maßnahmenplanung.",
      "Durch Erfahrung in der Seilklettertechnik ist der Betrieb auch Ansprechpartner für Problembaumfällungen, wenn die räumlichen Gegebenheiten den Einsatz anderer Technik erschweren.",
    ],
    highlights: [
      "Baumpflege und Baumkürzungen nach ZTV-Baumpflege-Richtlinien",
      "Baumkontrollen im Hinblick auf die Verkehrssicherheit",
      "Sturmschaden-Notdienst bei beschädigten Bäumen",
    ],
    sections: [
      {
        type: "text",
        title: "Baumpflege-Maßnahmen",
        paragraphs: [
          "Baumpflege-Maßnahmen dienen der Vitalität, der Sicherheit und der natürlichen weiteren Entwicklung eines Baumes. Dazu gehören auch Vorsorgemaßnahmen, damit Bäume möglichst gesund bleiben.",
          "Besonders im öffentlichen Raum spielt der Sicherheitsaspekt eine wichtige Rolle. Instabile Äste, Totholz oder ein notwendiger Lichtraumprofilschnitt müssen fachlich eingeordnet werden.",
        ],
      },
      {
        type: "text",
        title: "Baumkontrollen",
        paragraphs: [
          "Baumkontrollen dienen im Wesentlichen der Überprüfung der Verkehrssicherheit. Dabei können sichtbare Schäden, Krankheiten, Schädlingsbefall und Pflegebedarf betrachtet werden.",
          "Je nach Anfrage können Ergebnisse dokumentiert und bei größeren Beständen in ein nummeriertes Baumkataster überführt werden.",
        ],
      },
      {
        type: "bulletList",
        title: "Leistungen in diesem Bereich",
        items: [
          "Totholzentfernung",
          "Kronenpflege",
          "Lichtraumprofilschnitt",
          "Wiederherstellung der Verkehrssicherheit",
          "Jungbaumschnitt",
          "Problembaumfällungen und Abtragungen nach Situation vor Ort",
        ],
      },
    ],
    contactHint:
      "Benoetigen Sie Beratung zur Baumpflege, Baumfällung oder Baumkontrolle? Baumpflege Busse stimmt mit Ihnen die nächsten Schritte ab.",
    relatedServices: ["beratung", "boden-und-erdarbeiten", "sturmschadenservice", "naturschutz-und-baubegleitung"],
    needsVerification: [
      "Mitgliedschaft im Fachverband geprüfter Baumpfleger",
      "FLL-Zertifizierung",
      "ZTV-Baumpflege-Bezug",
      "Seilklettertechnik A+B",
    ],
  },
  {
    slug: "beratung",
    title: "Beratende Dienstleistungen",
    shortTitle: "Beratung",
    eyebrow: "Beratung",
    description:
      "Beratung zu Waldwirtschaft, Forstwirtschaft, Zukunftswäldern, Neuanpflanzungen, Baumpflege und Grenzbäumen.",
    seoTitle: "Beratende Dienstleistungen",
    seoDescription:
      "Beratung von Baumpflege Busse zu Waldwirtschaft, Forstwirtschaft, Zukunftswäldern, Aufforstung, Baumpflege und Grenzbäumen.",
    heroImage: serviceImagePath("beratung"),
    heroImageAlt: "Platzhalter für beratende Dienstleistungen rund um Wald und Baum",
    category: "primary",
    intro: [
      "Wälder und Bäume sind extremen Einflüssen wie Trockenheit, Hitze, Unwettern, Stürme, Krankheiten und Schädlingen ausgesetzt. Eine fachliche Beratung hilft, Maßnahmen sinnvoll einzuordnen.",
      "Baumpflege Busse betrachtet Wald und Baum ganzheitlich und achtet auf eine möglichst schonende Arbeitsweise.",
    ],
    sections: [
      {
        type: "text",
        title: "Zukunftswälder",
        paragraphs: [
          "Durch veränderte Klimabedingungen verändert sich langfristig auch die Beschaffenheit von Wäldern. Mischwälder können gegenüber Extremwetterlagen resilienter sein und eine größere Biodiversität bieten.",
          "Forstwirtschaftsmeister Tristan Busse berät zur Planung und Anlage von Zukunftswäldern und zur Aufforstung.",
        ],
      },
      {
        type: "text",
        title: "Grenzbäume",
        paragraphs: [
          "Grenzbäume und Gehölze auf Grundstücksgrenzen können besondere Fragen auslösen. Baumpflege Busse berät zur Pflege oder Neuanpflanzung solcher Bäume.",
        ],
      },
      {
        type: "bulletList",
        title: "Beratungsthemen",
        items: [
          "Waldbewirtschaftung",
          "Planung und Anlage von Zukunftswäldern",
          "Aufforstung und Neuanpflanzungen",
          "Baumpflegemaßnahmen an bestehendem Baumbestand",
          "Grenzbäume",
        ],
      },
    ],
    contactHint: "Kontaktieren Sie Baumpflege Busse für eine fachliche Einordnung Ihres individuellen Projekts.",
    relatedServices: ["baumfaellungen-und-baumpflege", "naturschutz-und-baubegleitung", "landschaftspflege"],
    needsVerification: ["BGB-Hinweise zu Grenzbäumen vor Veröffentlichung rechtlich prüfen"],
  },
  {
    slug: "boden-und-erdarbeiten",
    title: "Bodenarbeiten und Erdarbeiten",
    shortTitle: "Boden- und Erdarbeiten",
    eyebrow: "Boden und Standort",
    description:
      "Boden- und Erdarbeiten rund um Baum, Wurzeln, Baumstumpf, Neuanpflanzung und Geländemodellierung.",
    seoTitle: "Bodenarbeiten und Erdarbeiten",
    seoDescription:
      "Baumpflege Busse plant Bodenarbeiten und Erdarbeiten wie Baumstumpfentfernung, Wurzelentfernung, Mini-Baggerarbeiten und Modellierungen.",
    heroImage: serviceImagePath("boden-und-erdarbeiten"),
    heroImageAlt: "Platzhalter für Bodenarbeiten und Erdarbeiten",
    category: "primary",
    intro: [
      "Bodenarbeiten und Erdarbeiten sind häufig die Grundlage für weitere Garten- und Landschaftsbau-Arbeiten. Manchmal müssen Baumwurzeln oder Baumstümpfe entfernt werden, bevor eine Neuanpflanzung oder Neugestaltung möglich ist.",
      "Auch Bodenbeschaffenheit, Oberboden, Unterboden und eine nachhaltige Weiternutzung von abgetragener Erde können Teil der Beratung sein.",
    ],
    sections: [
      {
        type: "text",
        title: "Arbeiten mit Blick auf den Standort",
        paragraphs: [
          "Bei Projekten wie Gräben, Terrassen, Wegebau, Teichen oder Modellierungen wird die Situation vor Ort betrachtet. Abgetragene Erde kann bei passender Qualität weiterverwendet werden.",
          "Der vorhandene Maschinenpark umfasst unter anderem Mini-Bagger und Allradkipper, sodass auch herausfordernde Bedingungen eingeordnet werden können.",
        ],
      },
      {
        type: "bulletList",
        title: "Angebot im Bereich Boden und Erde",
        items: [
          "Baumstumpf- und Baumwurzelentfernung",
          "Erdarbeiten mit Mini-Bagger",
          "Neuanpflanzungen",
          "Erdaushub für bauliche Maßnahmen wie Gräben",
          "Modellierungsarbeiten",
        ],
      },
    ],
    contactHint: "Für Boden- und Erdarbeiten ist eine Abstimmung vor Ort besonders sinnvoll.",
    relatedServices: ["baumfaellungen-und-baumpflege", "landschaftspflege", "zaunbau"],
    needsVerification: ["Maschinenbestand und konkrete Einsatzmöglichkeiten prüfen"],
  },
  {
    slug: "hecken-und-formschnitt",
    title: "Heckenschnitte und Formschnitte",
    shortTitle: "Hecken- und Formschnitt",
    eyebrow: "Gehölzpflege",
    description:
      "Heckenpflege, Formschnitt, Ziergehölzpflege, Obstbaumschnitt und Strauchschnitt nach Gehölz, Schnittzeitpunkt und Aufgabe.",
    seoTitle: "Heckenschnitte und Formschnitte",
    seoDescription:
      "Baumpflege Busse übernimmt Heckenschnitte, Formschnitte, Ziergehölzpflege, Obstbaumschnitt, Strauchschnitt und Jungbaumpflege.",
    heroImage: serviceImagePath("hecken-und-formschnitt"),
    heroImageAlt: "Platzhalter für Hecken- und Formschnitt",
    category: "primary",
    intro: [
      "Hecken dienen im Garten und im öffentlichen Raum als Begrenzung, Sichtschutz oder gestalterisches Element. Regelmäßige Hecken- und Formschnitte tragen zur Pflege und Formstabilität bei.",
      "Schnittart und Schnittzeitpunkt hängen vom Gehölz, der Situation und naturschutzfachlichen Rahmenbedingungen ab.",
    ],
    sections: [
      {
        type: "text",
        title: "Schnittzeitpunkt und Pflege",
        paragraphs: [
          "Die alte Website weist darauf hin, dass starke Rückschnitte und die Entfernung von Hecken nach Bundesnaturschutzgesetz zeitlich beschränkt sein können. Schonende Pflegeschnitte sind davon gesondert zu betrachten.",
          "Baumpflege Busse berät zum passenden Vorgehen und zur konkreten Ausführung.",
        ],
      },
      {
        type: "bulletList",
        title: "Leistungen",
        items: [
          "Heckenschnitt",
          "Formschnitt",
          "Ziergehölz-Pflege",
          "Obstbaumschnitt",
          "Strauchschnitt",
          "Aufbau- und Erziehungsschnitte von Jungbäumen",
        ],
      },
    ],
    relatedServices: ["landschaftspflege", "baumfaellungen-und-baumpflege", "naturschutz-und-baubegleitung"],
    needsVerification: ["Bundesnaturschutzgesetz-Hinweise rechtlich und fachlich prüfen"],
  },
  {
    slug: "landschaftspflege",
    title: "Landschaftspflege",
    shortTitle: "Landschaftspflege",
    eyebrow: "Flächenpflege",
    description:
      "Pflege von Gärten, Landschaften, kommunalen Flächen, Gehölzen, Rasen, Sträuchern und Grünstrukturen.",
    seoTitle: "Landschaftspflege",
    seoDescription:
      "Baumpflege Busse bietet Landschaftspflege, Gehölzpflege, Rasenschnitt, Strauchschnitt, Grünschnittentsorgung und Pflege von Flächen.",
    heroImage: serviceImagePath("landschaftspflege"),
    heroImageAlt: "Platzhalter für Landschaftspflege",
    category: "primary",
    intro: [
      "Landschaftspflege sorgt nicht nur für gepflegte Gärten und Flächen, sondern kann auch einen Beitrag zum Naturschutz und zur Förderung der Biodiversität leisten.",
      "Baumpflege Busse ist Ansprechpartner für private, gewerbliche und kommunale Flächen und ordnet Umfang und Vorgehen nach der konkreten Situation ein.",
    ],
    sections: [
      {
        type: "text",
        title: "Pflege von Grünflächen",
        paragraphs: [
          "Gepflegte Grünflächen können Lebensraum, Rückzugsort und Bodenschutz zugleich sein. Gerade im städtischen Raum hat die Pflege von Landschaften und Gehölzen eine wichtige Funktion.",
        ],
      },
      {
        type: "bulletList",
        title: "Beispiele für Landschaftspflege",
        items: [
          "Baumfällung und Baumpflege",
          "Bodenarbeiten und Erdarbeiten",
          "Heckenschnitte und Formschnitte",
          "Zaunbau",
          "Rasenschnitt",
          "Strauchschnitt",
          "Entsorgung von Grünschnitt und anderem Schnittgut",
          "Aufbau- und Erziehungsschnitte von Jungbäumen",
          "Entfernung von Efeu an schwer zugänglichen Hausfassaden",
        ],
      },
    ],
    relatedServices: ["hecken-und-formschnitt", "boden-und-erdarbeiten", "zaunbau", "naturschutz-und-baubegleitung"],
    needsVerification: ["Maschinenparkbezug und konkrete Flächenleistungen prüfen"],
  },
  {
    slug: "motorsaegen-lehrgaenge",
    title: "Motorsägen-Lehrgänge",
    shortTitle: "Motorsägen-Lehrgänge",
    eyebrow: "Kurse",
    description:
      "Motorsägen-Lehrgänge für gewerbliche Nutzer und Privatpersonen mit theoretischem und praktischem Teil.",
    seoTitle: "Motorsägen-Lehrgänge",
    seoDescription:
      "Baumpflege Busse bietet Motorsägen-Lehrgänge wie AS-Baum I, AS-Baum II und Brennholzschein nach Abstimmung an.",
    heroImage: serviceImagePath("motorsaegen-lehrgaenge"),
    heroImageAlt: "Platzhalter für Motorsägen-Lehrgänge",
    category: "additional",
    intro: [
      "Baumpflege Busse bietet Motorsägen-Lehrgänge für gewerbliche Nutzer und Privatpersonen an. Forstwirtschaftsmeister Tristan Busse gibt dabei Wissen zur Arbeit mit der Kettensäge weiter.",
      "Die Kurse umfassen nach der alten Inhaltsgrundlage jeweils einen theoretischen und praktischen Teil und lassen Raum für offene Fragen.",
    ],
    sections: [
      {
        type: "bulletList",
        title: "Genannte Lehrgänge",
        items: ["Arbeitssicherheit Baum I (AS-Baum I)", "Arbeitssicherheit Baum II (AS-Baum II)", "Brennholzschein"],
      },
      {
        type: "text",
        title: "AS-Baum I",
        paragraphs: [
          "Der Lehrgang AS-Baum I richtet sich vor allem an gewerbliche Teilnehmer und vermittelt benötigte Fachkenntnisse für gefährliche Baumarbeiten mit der Motorsäge.",
        ],
      },
      {
        type: "text",
        title: "AS-Baum II",
        paragraphs: [
          "AS-Baum II baut auf AS-Baum I auf. Laut alter Website geht es in diesem weiterführenden Lehrgang vorrangig um den Einsatz von Hubarbeitsbühnen bei Arbeiten mit der Motorsäge.",
        ],
      },
      {
        type: "text",
        title: "Brennholzschein und Carving",
        paragraphs: [
          "Der Brennholzschein richtet sich an Privatpersonen, die selbst im Wald Säge- beziehungsweise Fällarbeiten durchführen möchten.",
          "Carving-Kurse beziehungsweise Schnitzen mit der Motorsäge sind nach Rücksprache und bei entsprechender Gruppengröße als mögliches Thema genannt.",
        ],
      },
    ],
    notice:
      "Termine, Voraussetzungen, Preise und konkrete Anerkennungen werden hier nicht behauptet und müssen vor Veröffentlichung bestätigt werden.",
    contactHint: "Zur Anmeldung oder Rückfrage zu Kursen empfiehlt sich die direkte Kontaktaufnahme per E-Mail.",
    relatedServices: ["baumfaellungen-und-baumpflege", "beratung", "landschaftspflege"],
    needsVerification: ["SVLFG-Bezug", "Kurstermine", "Teilnahmevoraussetzungen", "Anerkennungen", "Preise"],
  },
  {
    slug: "naturschutz-und-baubegleitung",
    title: "Naturschutz und ökologische Baubegleitung",
    shortTitle: "Naturschutz und Baubegleitung",
    eyebrow: "Naturschutz",
    description:
      "Baumfachliche Baubegleitung, Baumschutz, Wurzelschutz und Beratung zu Naturschutzprojekten.",
    seoTitle: "Naturschutz und ökologische Baubegleitung",
    seoDescription:
      "Baumpflege Busse unterstützt bei ökologischer Baubegleitung, direktem und indirektem Baumschutz, Wurzelschutz und Naturschutzprojekten.",
    heroImage: serviceImagePath("naturschutz-und-baubegleitung"),
    heroImageAlt: "Platzhalter für Naturschutz und ökologische Baubegleitung",
    category: "primary",
    intro: [
      "Bauvorhaben stehen nicht immer im Einklang mit vorhandenen Bäumen, Wurzeln und Landschaftsstrukturen. Ökologische beziehungsweise dendrologische Baubegleitung ordnet solche Situationen baumfachlich ein.",
      "Baumpflege Busse unterstützt Bauherren, Architekten, Städte und Kommunen mit Fachkompetenz im Baumschutz und bei naturschutzfachlichen Fragen.",
    ],
    sections: [
      {
        type: "bulletList",
        title: "Ökologische Baubegleitung",
        items: [
          "Direkter und indirekter Baumschutz",
          "Beratung und Umsetzung von Ausgleichs- und Ersatzmaßnahmen",
          "Errichtung von Schutzzäunen",
          "Wurzelschutzmaßnahmen wie Wurzelvorhang und Wurzelsuchgräben",
          "Durchführung notwendiger Baumpflege-Arbeiten",
        ],
      },
      {
        type: "text",
        title: "Naturschutz",
        paragraphs: [
          "Bäume und ihre Bestandteile können Lebensraum für viele Lebewesen sein. Deshalb werden Brut- und Nistzeiten, Rückzugsorte und Wald-Erhaltung in der Beratung berücksichtigt.",
        ],
      },
      {
        type: "bulletList",
        title: "Genannte Naturschutzprojekte",
        items: [
          "Errichtung von Vogelkästen und Bruthöhlen",
          "Beratung zur Konzeption von Zukunftswäldern",
          "Bäume als Lebensraum schutzbedürftiger Lebewesen",
        ],
      },
    ],
    relatedServices: ["beratung", "baumfaellungen-und-baumpflege", "landschaftspflege"],
    needsVerification: ["Behördliche Anforderungen", "Naturschutzrechtliche Aussagen", "Anerkennungen"],
  },
  {
    slug: "brennholz",
    title: "Verkauf von Brennholz",
    shortTitle: "Brennholz",
    eyebrow: "Holzprodukte",
    description:
      "Brennholz, Kaminholz, Scheitholz und Stammholz aus regionaler Verarbeitung nach Verfügbarkeit und Abstimmung.",
    seoTitle: "Brennholz und Kaminholz",
    seoDescription:
      "Baumpflege Busse bietet Brennholz, Kaminholz, Scheitholz und Stammholz nach Verfügbarkeit, mit Selbstabholung oder Lieferung nach Rücksprache.",
    heroImage: serviceImagePath("brennholz"),
    heroImageAlt: "Platzhalter für Brennholz und Kaminholz",
    category: "additional",
    intro: [
      "Durch forstwirtschaftliche Arbeiten bietet Baumpflege Busse Brennholz und Kaminholz zum Verkauf an. Die alte Website beschreibt Holz aus heimischen Wäldern beziehungsweise regionaler Landschaft.",
      "Das Angebot wird als Brennholz, Kaminholz, Scheitholz und Stammholz eingeordnet und richtet sich nach Verfügbarkeit und konkreter Abstimmung.",
    ],
    sections: [
      {
        type: "text",
        title: "Holzarten und Masse",
        paragraphs: [
          "Genannt werden unterschiedliche Holzarten wie Buche, Eiche, Birke und Esche, einzeln oder als Mischholz-Lieferung. Das Angebot umfasst frisches und getrocknetes Brennholz.",
          "Die alte Website nennt Scheitlängen von ca. 25 cm bis 50 cm sowie Verkauf als Schüttraummeter, Raummeter oder Festraummeter.",
        ],
      },
      {
        type: "bulletList",
        title: "Abstimmung vor Kauf",
        items: ["aktuelle Verfügbarkeit", "Holzart", "Menge", "Selbstabholung", "Liefermöglichkeit", "aktuelle Preise"],
      },
    ],
    notice:
      "Verfügbarkeit, Holzarten, Mengen, Lieferung und Preise müssen vor Veröffentlichung beziehungsweise Anfrage aktuell bestätigt werden.",
    relatedServices: ["hackschnitzel", "baumfaellungen-und-baumpflege", "boden-und-erdarbeiten"],
    needsVerification: ["Produktverfügbarkeit", "Liefermöglichkeit", "Preise", "kein Auslandszukauf"],
  },
  {
    slug: "hackschnitzel",
    title: "Verkauf von Hackschnitzeln",
    shortTitle: "Hackschnitzel",
    eyebrow: "Holzprodukte",
    description:
      "Hackschnitzel aus anfallendem Holzmaterial für Garten, Wege, Hochbeete, Kompost, Heizung oder Veranstaltungen.",
    seoTitle: "Hackschnitzel Verkauf",
    seoDescription:
      "Baumpflege Busse verarbeitet anfallendes Holz zu Hackschnitzeln und bietet Hackschnitzel nach Verfügbarkeit zur Selbstabholung oder Lieferung an.",
    heroImage: serviceImagePath("hackschnitzel"),
    heroImageAlt: "Platzhalter für Hackschnitzel",
    category: "additional",
    intro: [
      "Im Rahmen der Baum- und Landschaftspflege können anfallende Materialien wie Baumstämme oder Äste zu Hackschnitzeln verarbeitet werden.",
      "Die alte Website nennt einen eigenen Hacker und beschreibt, dass Hackschnitzel auch direkt am Einsatzort produziert werden können.",
    ],
    sections: [
      {
        type: "bulletList",
        title: "Genannte Einsatzbereiche",
        items: [
          "Gartengestaltung und Beet-Abdeckung",
          "Wegebau im Garten",
          "Kompostierung und Hochbeete",
          "Hackschnitzelheizung",
          "Bodenbelag für Veranstaltungen",
        ],
      },
      {
        type: "text",
        title: "Verkauf und Abstimmung",
        paragraphs: [
          "Der Verkauf ist in der alten Inhaltsgrundlage als Schüttraummeter beziehungsweise Kubikmeter beschrieben. Selbstabholung und Lieferung werden genannt, müssen aber konkret abgestimmt werden.",
        ],
      },
    ],
    notice:
      "Aktuelle Preise, Mengen, Liefermöglichkeiten und Produktverfügbarkeit müssen vor Veröffentlichung bestätigt werden.",
    relatedServices: ["brennholz", "landschaftspflege", "baumfaellungen-und-baumpflege"],
    needsVerification: ["eigener Hacker", "Masseinheiten", "Liefermöglichkeit", "Preise"],
  },
  {
    slug: "sturmschadenservice",
    title: "24-Stunden-Sturmschadenbeseitigung",
    shortTitle: "Sturmschadenservice",
    eyebrow: "Notdienst",
    description:
      "24-Stunden-Notdienst bei akuten Sturmschäden an beschädigten, gebrochenen oder umgestuerzten Bäumen.",
    seoTitle: "Sturmschadenservice",
    seoDescription:
      "Baumpflege Busse unterstützt bei Sturmschäden mit Sicherung, Beseitigung, Abfuhr und Baumkontrolle nach akuten Schäden.",
    heroImage: serviceImagePath("sturmschadenservice"),
    heroImageAlt: "Platzhalter für Sturmschadenservice",
    category: "primary",
    intro: [
      "Durch Extremwetter, Unwetter und weitere Einflüsse können auch gesunde Bäume Schäden erleiden und zur Gefahr werden.",
      "Baumpflege Busse bietet für solche Fälle einen 24-Stunden-Notdienst zur Beseitigung von Sturmschäden an.",
    ],
    highlights: [
      "24-Stunden-Notdienst bei akuten Sturmschäden",
      "Sicherung der Gefahrenstelle",
      "Beseitigung und Abfuhr von Baumteilen und Grünschnitt",
    ],
    sections: [
      {
        type: "text",
        title: "Sicherung und Beseitigung",
        paragraphs: [
          "Im Schadensfall geht es zunächst um Sicherung und fachliche Einschaetzung. Neben umgestuerzten Bäumen können auch abgebrochene Äste und geschädigte Kronen betroffen sein.",
          "Je nach Schadenslage kann spezialisierte Seilklettertechnik zum Einsatz kommen. Der Maschinen- und Gerätepark unterstützt bei komplizierten Einsätzen und bei der Abfuhr.",
        ],
      },
      {
        type: "bulletList",
        title: "Leistungen bei Sturmschäden",
        items: [
          "24-Stunden-Notdienst bei akuten Sturmschäden",
          "Sicherung der Gefahrenstelle und Schadensbeseitigung",
          "Abfuhr von Baumstämmen und abgebrochenen Ästen",
          "Abfuhr des anfallenden Grünschnitts",
          "Abschließende Begutachtung zur Verkehrssicherheit",
          "Beratung zu möglichen Sicherungsmaßnahmen",
        ],
      },
    ],
    notice:
      "Die Seite nennt einen 24-Stunden-Notdienst, formuliert aber keine garantierte Reaktionszeit.",
    contactHint: "Bei akuten Sturmschäden nutzen Sie bevorzugt den direkten Telefonkontakt.",
    relatedServices: ["baumfaellungen-und-baumpflege", "beratung", "boden-und-erdarbeiten"],
    needsVerification: ["24-Stunden-Notdienst", "ETW", "FLL-Baumkontrolleur", "Maschinenpark"],
  },
  {
    slug: "zaunbau",
    title: "Zaunbau",
    shortTitle: "Zaunbau",
    eyebrow: "Grundstück",
    description:
      "Zaunbau als zusaetzliche Leistung rund um Grundstück, Fläche und Landschaftspflege nach konkreter Aufgabenstellung.",
    seoTitle: "Zaunbau",
    seoDescription:
      "Baumpflege Busse bietet Zaunbau als ergänzende Leistung rund um Grundstück und Fläche nach individueller Abstimmung an.",
    heroImage: serviceImagePath("zaunbau"),
    heroImageAlt: "Platzhalter für Zaunbau",
    category: "additional",
    intro: [
      "Zaunbau ist auf der alten Website als eigene Leistungsseite und innerhalb der Landschaftspflege genannt. Der vollständige Quellinhalt war im Audit nicht belastbar abrufbar.",
      "Die Leistung bleibt deshalb technisch geplant und wird vorsichtig als ergänzende Leistung rund um Grundstück und Fläche eingeordnet.",
    ],
    sections: [
      {
        type: "notice",
        title: "Inhalt vor Veröffentlichung nachfassen",
        text: "Vor der finalen Veröffentlichung muss der konkrete Zaunbau-Leistungsumfang mit Baumpflege Busse bestätigt werden.",
      },
      {
        type: "text",
        title: "Abstimmung nach Aufgabenstellung",
        paragraphs: [
          "Umfang, Material, Ausführung und Anschluss an weitere Landschaftspflegearbeiten werden nicht pauschal behauptet, sondern müssen anhand der konkreten Anfrage abgestimmt werden.",
        ],
      },
    ],
    notice:
      "Der alte Quellinhalt für Zaunbau muss vor einer finalen Redaktion erneut geprüft oder vom Kunden bestätigt werden.",
    relatedServices: ["landschaftspflege", "boden-und-erdarbeiten", "hecken-und-formschnitt"],
    needsVerification: ["vollständiger Leistungsumfang Zaunbau"],
  },
] satisfies Service[];

const expectedServiceSlugs = [
  "baumfaellungen-und-baumpflege",
  "beratung",
  "boden-und-erdarbeiten",
  "hecken-und-formschnitt",
  "landschaftspflege",
  "motorsaegen-lehrgaenge",
  "naturschutz-und-baubegleitung",
  "brennholz",
  "hackschnitzel",
  "sturmschadenservice",
  "zaunbau",
] as const;

export type ServiceSlug = (typeof expectedServiceSlugs)[number];

const isNonEmpty = (value: string) => value.trim().length > 0;

const validateServices = (items: readonly Service[]) => {
  const slugs = new Set<string>();
  const expectedSlugSet = new Set<string>(expectedServiceSlugs);

  if (items.length !== expectedServiceSlugs.length) {
    throw new Error(`Expected exactly ${expectedServiceSlugs.length} services, found ${items.length}.`);
  }

  for (const slug of expectedServiceSlugs) {
    if (!items.some((service) => service.slug === slug)) {
      throw new Error(`Missing required service slug "${slug}".`);
    }
  }

  for (const service of items) {
    const label = service.slug || service.title || "unknown service";

    if (!isNonEmpty(service.slug)) {
      throw new Error(`Service "${label}" requires a non-empty slug.`);
    }

    if (slugs.has(service.slug)) {
      throw new Error(`Duplicate service slug "${service.slug}".`);
    }

    if (!expectedSlugSet.has(service.slug)) {
      throw new Error(`Unexpected service slug "${service.slug}".`);
    }

    slugs.add(service.slug);

    if (!isNonEmpty(service.title)) {
      throw new Error(`Service "${label}" requires a non-empty title.`);
    }

    if (!isNonEmpty(service.description)) {
      throw new Error(`Service "${label}" requires a non-empty description.`);
    }

    if (!isNonEmpty(service.seoTitle)) {
      throw new Error(`Service "${label}" requires a non-empty SEO title.`);
    }

    if (!isNonEmpty(service.seoDescription)) {
      throw new Error(`Service "${label}" requires a non-empty SEO description.`);
    }

    if (!isNonEmpty(service.heroImage)) {
      throw new Error(`Service "${label}" requires a non-empty hero image path.`);
    }

    if (!isNonEmpty(service.heroImageAlt)) {
      throw new Error(`Service "${label}" requires a non-empty hero image alt text.`);
    }

    if (!Array.isArray(service.sections) || service.sections.length === 0) {
      throw new Error(`Service "${label}" requires at least one content section.`);
    }

    const relatedSlugs = new Set<string>();

    for (const relatedSlug of service.relatedServices) {
      if (!expectedSlugSet.has(relatedSlug)) {
        throw new Error(`Service "${label}" references unknown related service "${relatedSlug}".`);
      }

      if (relatedSlug === service.slug) {
        throw new Error(`Service "${label}" must not reference itself as related service.`);
      }

      if (relatedSlugs.has(relatedSlug)) {
        throw new Error(`Service "${label}" has duplicate related service "${relatedSlug}".`);
      }

      relatedSlugs.add(relatedSlug);
    }
  }
};

validateServices(services);

export const primaryServices = services.filter((service) => service.category === "primary");
export const additionalServices = services.filter((service) => service.category === "additional");

export const getServiceBySlug = (slug: string) => services.find((service) => service.slug === slug);

export const getRelatedServices = (service: Service) =>
  service.relatedServices.map((slug) => {
    const relatedService = getServiceBySlug(slug);

    if (!relatedService) {
      throw new Error(`Service "${service.slug}" references unknown related service "${slug}".`);
    }

    return relatedService;
  });
