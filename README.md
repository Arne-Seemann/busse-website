# Baumpflege Busse GmbH Website

## Zweck

Dieses Repository ist das aktuelle Astro-Kundenprojekt fuer die neue Website der Baumpflege Busse GmbH aus Porta Westfalica. Es basiert auf einem wiederverwendbaren Website-Blueprint, wurde aber auf echte Stammdaten, lokale Bildplatzhalterstruktur und eine projektspezifische Designrichtung umgestellt.

Die Website ist noch nicht veroeffentlichungsfertig. Echte Bildmedien, weitere Unterseiten, finale Leistungsredaktion und gepruefte Rechtstexte stehen noch aus.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Der Dev-Server soll gemaess Projektanweisung im Hintergrundmodus genutzt werden, wenn er durch Codex gestartet wird:

```bash
astro dev --background
```

## Pruefungen

```bash
npm run check
npm run build
npm run check:placeholders
npm run check:release
```

`npm run check:release` bleibt bis zur fachlichen und rechtlichen Fertigstellung erwartbar blockierend. Platzhalter und Rechtsseiten duerfen nicht durch Fake-Werte ersetzt werden.

## Aktueller Website-Stand

Vorhandene Routen:

- `/`: erste echte Startseitenfassung fuer Baumpflege Busse.
- `/leistungen`: strukturierte Leistungsseite mit bekannten Leistungsthemen und lokalen Platzhalterbildern.
- `/impressum`: technische Rechtsseite, noch nicht freigegeben.
- `/datenschutz`: technische Rechtsseite, noch nicht freigegeben.

Die Startseite nutzt aktuell:

- `Hero`: Einstieg fuer Baumpflege Busse mit lokalem Hero-Platzhalterbild.
- `FeatureGrid`: Hauptleistungen und fachliche Kompetenzpunkte.
- `ImageText`: Unternehmens- und Vertrauensabschnitt mit lokalem About-Platzhalterbild.
- vorhandene UI-Primitives fuer Einsatzgebiet und Kontaktabschluss.

Die Leistungsseite nutzt `Hero`, `ImageText`, `FeatureGrid`, `Section`, `Heading`, `Card` und `ButtonLink`. Es wurde keine neue generische Service-Section eingefuehrt.

Die Navigation verweist auf `/leistungen`; `Ueber uns` und `Kontakt` bleiben bis zur Umsetzung eigener Unterseiten Startseitenanker.

## Verfuegbare Sections

Das Projekt enthaelt aktuell diese produktionsnahen, generischen Sections:

- `Hero`: Seiteneinstieg mit genau einem sichtbaren `h1`, optionalen Aktionen und optionalem Bild.
- `FeatureGrid`: semantische Liste gleichwertiger Features, Leistungen, Vorteile oder Einsatzbereiche.
- `ImageText`: zweispaltiger Bild-Text-Abschnitt fuer Unternehmens-, Vertrauens- oder Kontextinhalte.

Sections liegen in `src/components/sections/`, verwenden die gemeinsame Variantensprache `tone = "default" | "muted" | "accent" | "dark"` und `spacing = "compact" | "default" | "large"` und enthalten standardmaessig kein Client-JavaScript.

## Dokumentation

Wichtige Dokumente:

- `AGENTS.md`: verbindliche Arbeitsregeln fuer Codex-Aufgaben.
- `docs/project-plan.md`: Projektplan fuer Baumpflege Busse GmbH.
- `docs/01-architecture.md`: technische Architektur.
- `docs/03-design-system.md`: Designsystem und aktuelle Token-Richtung.
- `docs/04-components.md`: Komponenten- und Section-Vertrag.
- `docs/07-agent-readiness.md`: Regeln fuer spaetere Agentenoperationen.
- `docs/implementation/022-first-client-homepage.md`: Dokumentation der ersten echten Startseitenfassung.
- `docs/implementation/023-services-page.md`: Dokumentation der Leistungsseite.

## Wichtiger Veroeffentlichungsstatus

Die Rechtsseiten `/impressum` und `/datenschutz` sind weiterhin nicht als rechtlich freigegeben zu behandeln. Eine erfolgreiche technische Pruefung bedeutet nicht, dass die Website veroeffentlichungsbereit ist.