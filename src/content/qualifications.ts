export type QualificationCategory =
  | "formal-degree"
  | "certification"
  | "course-qualification"
  | "examiner-or-instructor";

export interface Qualification {
  id: string;
  title: string;
  category: QualificationCategory;
  description: string;
  needsVerification?: boolean;
}

export const qualifications = [
  {
    id: "forstwirtschaftsmeister",
    title: "Forstwirtschaftsmeister",
    category: "formal-degree",
    description:
      "Formaler Abschluss von Tristan Busse und fachliche Grundlage für forstwirtschaftliche Einordnung und praktische Arbeiten.",
    needsVerification: true,
  },
  {
    id: "fachagrarwirt-baumpflege",
    title: "Staatlich geprüfter Fachagrarwirt für Baumpflege",
    category: "formal-degree",
    description:
      "Baumfachliche Qualifikation für Pflege, Kontrolle, Beratung und fachgerechte Arbeiten am Baum.",
    needsVerification: true,
  },
  {
    id: "fll-baumkontrolleur",
    title: "FLL Baumkontrolleur",
    category: "certification",
    description:
      "Qualifikation für Baumkontrollen im Hinblick auf die Verkehrssicherheit nach FLL-Richtlinien.",
    needsVerification: true,
  },
  {
    id: "eac-european-tree-worker",
    title: "EAC European Tree Worker",
    category: "certification",
    description: "Zertifizierung als European Tree Worker im Kontext fachgerechter Baumpflege.",
    needsVerification: true,
  },
  {
    id: "seilklettertechnik-ab",
    title: "Seilklettertechnik A+B",
    category: "course-qualification",
    description:
      "Qualifikation für Arbeiten mit Seilklettertechnik, insbesondere bei schwer zugänglichen Baumarbeiten.",
    needsVerification: true,
  },
  {
    id: "psa-pruefer",
    title: "PSA-Prüfer",
    category: "examiner-or-instructor",
    description: "Prüferrolle für persoenliche Schutzausrüstung gegen Absturz.",
    needsVerification: true,
  },
  {
    id: "ausbilder-brennholzscheine",
    title: "Ausbilder für Brennholzscheine",
    category: "examiner-or-instructor",
    description: "Ausbilderrolle für Brennholzscheine im Rahmen des Kursangebots.",
    needsVerification: true,
  },
  {
    id: "as-baum-i",
    title: "AS-Baum I",
    category: "course-qualification",
    description:
      "Lehrgangsqualifikation beziehungsweise Kursangebot Arbeitssicherheit Baum I für Arbeiten mit der Motorsäge.",
    needsVerification: true,
  },
  {
    id: "as-baum-ii",
    title: "AS-Baum II",
    category: "course-qualification",
    description:
      "Lehrgangsqualifikation beziehungsweise Kursangebot Arbeitssicherheit Baum II als weiterfuehrendes Thema.",
    needsVerification: true,
  },
] satisfies Qualification[];
