export type CareerStatus = "verification-required";

export interface CareerImage {
  src: string;
  alt: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  status: CareerStatus;
  employmentType: string;
  summary: string;
  tasks: string[];
  profile: string[];
  verificationRequired: string[];
}

export const careerOpenings = [
  {
    id: "fachpersonal-baumpflege",
    title: "Fachpersonal im Bereich Baumpflege (m/w/d)",
    status: "verification-required",
    employmentType: "Vollzeit oder Teilzeit nach Rücksprache",
    summary:
      "Die bisherige Website nennt Fachpersonal im Bereich Baumpflege als Stellenprofil. Ob aktuell eine passende Stelle frei ist, muss vor Veröffentlichung bestätigt werden.",
    tasks: [
      "Arbeiten mit Hubsteiger und Seilklettertechnik nach Qualifikation und Aufgabenstellung",
      "Kronenpflege, Totholzentfernung und Lichtraumprofilschnitte",
      "Baumfällungen und Abtragungen",
      "Arbeiten mit der Motorsäge",
      "Neuanpflanzung, Jungbaumpflege und Schutzmaßnahmen",
      "Häckselarbeiten und Arbeiten im Zusammenhang mit Hackschnitzeln",
    ],
    profile: [
      "Ausbildung im Garten- und Landschaftsbau, in der Forstwirtschaft oder in der Landwirtschaft als dokumentierte Grundlage",
      "ETW, ETT oder FAW als ideale fachliche Qualifikation",
      "SKT-A oder SKT-B nach dokumentierter Inhaltsgrundlage",
      "Erfahrung mit Hubsteiger oder AS-Baum I/II nach dokumentierter Inhaltsgrundlage",
      "Fuehrerschein C oder C1 sowie FLL-Kenntnisse als dokumentierte Profilpunkte",
    ],
    verificationRequired: [
      "aktueller Stellenstatus",
      "Vollzeit oder Teilzeit nach Rücksprache",
      "Anforderungen und Qualifikationen",
      "Bewerbungsadresse",
      "Weiterbildungsangebot intern und extern",
    ],
  },
] satisfies CareerOpening[];


export const applicationInterestOptions = [
  "Baumpflege",
  "Landschaftspflege",
  "Forst- und Spezialarbeiten",
  "Ausbildung oder Einstieg",
  "Initiativvorstellung",
] as const;

export const applicationWorkModelOptions = ["Vollzeit", "Teilzeit", "nach Rücksprache", "noch offen"] as const;
export const careerHeroImage: CareerImage = {
  src: "/images/careers/karriere-hero-placeholder.svg",
  alt: "Neutraler Platzhalter für die Karriereseite von Baumpflege Busse",
};

export const careerTeamImage: CareerImage = {
  src: "/images/careers/karriere-team-placeholder.svg",
  alt: "Neutraler Platzhalter für Teamarbeit bei Baumpflege Busse",
};

export const careerWorkImage: CareerImage = {
  src: "/images/careers/karriere-arbeit-placeholder.svg",
  alt: "Neutraler Platzhalter für Arbeit im Freien mit Technik und Werkzeugen",
};

const isNonEmpty = (value: string) => value.trim().length > 0;

const validateCareerOpenings = (items: readonly CareerOpening[]) => {
  const ids = new Set<string>();

  if (items.length !== 1) {
    throw new Error(`Expected exactly 1 documented career opening, found ${items.length}.`);
  }

  for (const opening of items) {
    const label = opening.id || opening.title || "unknown career opening";

    if (!isNonEmpty(opening.id)) throw new Error(`Career opening "${label}" requires a non-empty id.`);
    if (ids.has(opening.id)) throw new Error(`Duplicate career opening id "${opening.id}".`);
    ids.add(opening.id);

    if (!isNonEmpty(opening.title)) throw new Error(`Career opening "${label}" requires a non-empty title.`);
    if (!isNonEmpty(opening.employmentType)) throw new Error(`Career opening "${label}" requires an employment type note.`);
    if (!isNonEmpty(opening.summary)) throw new Error(`Career opening "${label}" requires a summary.`);
    if (opening.status !== "verification-required") {
      throw new Error(`Career opening "${label}" must stay verification-required until confirmed.`);
    }
    if (!Array.isArray(opening.tasks) || opening.tasks.length === 0) {
      throw new Error(`Career opening "${label}" requires documented task items.`);
    }
    if (!Array.isArray(opening.profile) || opening.profile.length === 0) {
      throw new Error(`Career opening "${label}" requires documented profile items.`);
    }
    if (!Array.isArray(opening.verificationRequired) || opening.verificationRequired.length === 0) {
      throw new Error(`Career opening "${label}" requires verification notes.`);
    }
  }
};

validateCareerOpenings(careerOpenings);

export const primaryCareerOpening = careerOpenings[0];
