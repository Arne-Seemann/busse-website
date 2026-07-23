# Projektanweisungen

Diese Regeln gelten fuer alle zukuenftigen Codex-Aufgaben in diesem Repository.


## Projektziel

Das Projekt ist die technische Grundlage fuer eine professionelle, wiederverwendbare Website eines Baumpflegebetriebs. Die oeffentliche Website soll contentgetrieben, wartbar und fuer spaetere automatisierte Aenderungen vorbereitet sein.

Ein agentenbasiertes Verwaltungssystem ist als spaetere Erweiterung vorgesehen. Es soll Inhalte ueber eine Chat-Oberflaeche aendern, diese Aenderungen in einem Git-Branch umsetzen, eine Preview erzeugen und erst nach menschlicher Freigabe veroeffentlichen. Dieses System ist aktuell nicht Bestandteil der Implementierung.


## Techstack

- Astro als Standard fuer Seiten, Layouts und Komponenten.
- TypeScript im Strict Mode.
- Statisches Rendering als Standard.
- React oder andere Client-Frameworks nur bei tatsaechlicher clientseitiger Interaktivitaet.
- Keine neuen Abhaengigkeiten ohne begruendeten Bedarf.


## Development

When starting the dev server, use background mode:

```bash
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Verfuegbare npm-Scripts sind in `package.json` nachzulesen. Aktuell vorhanden sind:

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run astro`
- `npm run check`
- `npm run check:placeholders`
- `npm run check:release`


## Dokumentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

Vor jeder wesentlichen Aenderung ist die vorhandene Projektdokumentation in `docs/` zu lesen. Neue Architekturentscheidungen, Strukturentscheidungen und wesentliche technische Aenderungen muessen dokumentiert werden. Grosse Architekturentscheidungen benoetigen einen ADR in `docs/decisions/`.


## Architekturprinzipien

- Inhalte und Darstellung bleiben getrennt.
- Inhalte werden nicht unnoetig direkt in Komponenten fest eingebaut.
- Wiederverwendbare Komponenten werden nach Verantwortung getrennt.
- Seiten und Inhaltsbloecke sollen stabile IDs erhalten koennen.
- Inhaltsdaten sollen spaeter durch TypeScript- beziehungsweise Zod-Schemas validiert werden.
- Komponenten besitzen klar typisierte Props.
- Astro-Komponenten sind der Standard.
- Client-JavaScript wird nur bei echtem Bedarf eingesetzt.
- Das Repository bleibt fuer automatisierte Aenderungen, Tests, Previews und Git-basierte Freigaben vorbereitet.
- Neue Architekturentscheidungen werden dokumentiert.


## Erlaubte Komponentenverzeichnisse

- `src/components/ui/`: kleine, generische Grundbausteine.
- `src/components/layout/`: globale und wiederverwendbare Strukturkomponenten.
- `src/components/forms/`: Formulare, Formulargruppen und Formularfelder.
- `src/components/blocks/`: groessere, redaktionell einsetzbare Inhaltsbereiche.

Neue Komponenten sollen einem dieser Verzeichnisse zugeordnet werden. Weitere Komponentenebenen oder neue Kategorien benoetigen eine dokumentierte Begruendung.


## Benennung

- Astro-Komponenten: `PascalCase.astro`.
- TypeScript-Dateien: bevorzugt `kebab-case.ts`, sofern keine projektspezifische Regel entgegensteht.
- Dokumentation: `kebab-case.md`.
- Implementierungsschritte: fortlaufend dreistellig nummeriert, zum Beispiel `001-initial-project-structure.md`.
- ADRs: fortlaufend dreistellig nummeriert, zum Beispiel `ADR-001-use-astro.md`.
- Komponentenverzeichnisse und technische Dateien verwenden englische Namen.
- Website-Inhalte duerfen deutsch sein.
- Technische Dokumentation wird deutsch verfasst.


## TypeScript

- TypeScript Strict Mode ist verpflichtend.
- Props, Inhaltsmodelle und Hilfsfunktionen werden explizit typisiert.
- `any` ist zu vermeiden und nur mit klarer Begruendung einzusetzen.
- Validierbare Inhaltsdaten sollen spaeter ueber TypeScript- beziehungsweise Zod-Schemas beschrieben werden.
- Gemeinsame Typen gehoeren nach `src/types/`, schema-nahe Typen nach `src/schemas/`.


## Astro-Komponenten

- Astro-Komponenten sind die Standardloesung fuer UI und Layout.
- Komponenten haben eine klar begrenzte Verantwortung.
- Allgemein nutzbare Komponenten werden nicht projektspezifisch benannt.
- Varianten werden als begrenzte, typisierte Werte modelliert.
- Komponenten werden nicht vorsorglich mit sehr vielen Props ueberladen.
- Inhalte werden als Props, Slots oder strukturierte Daten uebergeben, nicht unnoetig fest verdrahtet.


## Styling

- Globale Styles gehoeren nach `src/styles/`.
- Komponentenbezogene Styles bleiben nah an der jeweiligen Komponente, sofern das zum Astro-Ansatz passt.
- Designwerte wie Farben, Typografie, Abstaende, Radien, Schatten, Breakpoints, Animationen sowie Fokus- und Interaktionszustaende werden zentral dokumentiert, sobald sie definiert werden.
- Es werden keine konkreten Designwerte erfunden, bevor das Designsystem festgelegt ist.
- Styling muss responsive und wartbar umgesetzt werden.


## Barrierefreiheit

- Semantisches HTML ist verpflichtend.
- Interaktive Elemente muessen per Tastatur nutzbar sein.
- Fokuszustaende duerfen nicht entfernt werden, ohne gleichwertigen Ersatz bereitzustellen.
- Bilder und Medien benoetigen angemessene Alternativtexte oder eine explizit dekorative Kennzeichnung.
- Formulare benoetigen eindeutige Labels, Fehlermeldungen und sinnvolle Statusmeldungen.


## Inhalte und stabile IDs

- Inhalte werden strukturiert abgelegt und nicht unnoetig in Komponenten eingebettet.
- Seiten, Inhaltsbloecke und spaetere Site Operations sollen stabile IDs verwenden koennen.
- IDs muessen dauerhaft, sprechend und unabhaengig von sichtbaren Ueberschriften sein.
- Medien sollen deterministisch abgelegt und referenziert werden koennen.
- Inhaltsaenderungen muessen fuer spaetere Agentenoperationen nachvollziehbar und klein haltbar sein.



## Strukturierte Konfiguration

- Globale Website- und Unternehmensdaten muessen zentral in der dafuer vorgesehenen Konfiguration gehalten werden.
- Oeffentliche Konfiguration muss ueber ein Schema validiert werden.
- Keine Geheimnisse, API-Keys, Tokens oder privaten Zugangsdaten in oeffentliche Konfigurationsdateien schreiben.
- Neue Konfigurationsfelder nur ergaenzen, wenn ein dokumentierter Verbraucher existiert.
- Schema und konkrete Konfiguration muessen gemeinsam angepasst werden.



## Rechtliche Inhalte

- Keine rechtlichen Angaben, Unternehmensdaten oder Datenschutzdetails erfinden.
- Platzhalterseiten duerfen nicht als veroeffentlichungsfertig markiert werden.
- `noindex` fuer unfertige Rechtsseiten darf nicht ohne dokumentierte Freigabe entfernt werden.
- Rechtstexte muessen vor Veroeffentlichung menschlich geprueft und freigegeben werden.



## Projektinitialisierung

- Initialisierung neuer Kundenprojekte folgt `docs/initialization.md`.
- Fehlende Kundendaten duerfen nicht erfunden werden.
- Technische Initialisierung ist keine Veroeffentlichungsfreigabe.
- Im normalen Initialisierungsvorgang nur die dokumentierten erlaubten Dateien veraendern.
- Bestehende kundenspezifische Werte nicht still ueberschreiben.
- Projektinitialisierungsdaten muessen vor Schreiboperationen mit `src/schemas/project-initialization.ts` validiert werden.
- Projektinitialisierung zuerst im Vorschaumodus ausfuehren; `--write` nur bei beabsichtigten Aenderungen verwenden.
- `--force` nur nach Pruefung bereits vorhandener Zielwerte verwenden.
- Folgepruefungen nach Schreiblaeufen ausfuehren und technischen Erfolg nicht als Veroeffentlichungsfreigabe ausgeben.
- Agenten duerfen `project-input.example.json` nur als Vorlage nutzen; Beispielwerte muessen ersetzt werden.

## Blueprint-Platzhalter

- Vor produktiver Freigabe ist `npm run check:release` auszufuehren.
- Platzhalterregeln duerfen nicht umgangen oder ohne dokumentierte Begruendung entfernt werden.
- Keine Fake-Werte verwenden, nur um die Platzhalterpruefung zu bestehen.
- Neue Blueprint-Platzhalter muessen mit einer passenden Pruefregel versehen werden.

## Tests und Validierung

- Nach Aenderungen sind die vorhandenen Validierungs- und Build-Kommandos aus `package.json` zu pruefen, soweit sie fuer die Aenderung relevant sind.
- Der Build ist mindestens mit `npm run build` zu pruefen, sofern die Projektumgebung dies zulaesst.
- Wenn ein Typecheck-Script fehlt oder ein Kommando nicht verfuegbar ist, muss dies im Abschlussbericht transparent genannt werden.
- Fehler duerfen nicht stillschweigend ignoriert werden.


## Abschluss jeder Aufgabe

Nach jeder Aufgabe ist kompakt zusammenzufassen:

- angelegte oder geaenderte Dateien,
- ausgefuehrte Pruefungen und Ergebnisse,
- getroffene Annahmen,
- offene Punkte,
- empfohlener naechster Implementierungsschritt.

## Sections

Beim Aufbau von Kundenwebsites gelten die Regeln aus `docs/01-architecture.md` und `docs/04-components.md`:

- Primitives bleiben klein und generisch.
- Layout-Komponenten organisieren Struktur und Seitenrahmen.
- Sections sind vollstaendige Seitenabschnitte.
- Vor dem Erstellen neuer Sections pruefen, ob eine vorhandene Section mit passenden Props ausreicht.
- Keine Kundendaten, Branchenannahmen oder rechtlichen Inhalte in generische Komponenten schreiben.
