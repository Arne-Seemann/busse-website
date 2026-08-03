# Website Blueprint

## Zweck

Dieses Repository ist die technische Grundlage fuer wiederverwendbare, contentgetriebene Websites kleiner Unternehmen und Organisationen. Es basiert auf Astro, TypeScript im Strict Mode und statischem Rendering.

Die aktuelle Arbeitsfassung enthaelt weiterhin Demo- und Kundenreferenzinhalte aus dem Baumpflege-Busse-Projekt. Diese Inhalte sind nicht als generische Blueprint-Vorgaben zu verstehen und muessen vor einer Ableitung ersetzt oder bewusst als Referenz entfernt werden.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Wenn Codex den Dev-Server startet, wird gemaess Projektanweisung der Hintergrundmodus genutzt:

```bash
astro dev --background
```

## Pruefungen

```bash
npm run test
npm run check
npm run build
npm run check:placeholders
npm run check:release
```

`npm run check:placeholders` laeuft im Informationsmodus. `npm run check:release` ist vor einer Veroeffentlichung verpflichtend und darf in einer Demo- oder unfertigen Kundenfassung wegen Platzhaltern, Demo-Markern oder nicht freigegebenen Rechtsseiten fehlschlagen.

## Konfiguration

Zentrale Website-Daten liegen in `src/config/site.ts` und werden ueber `src/schemas/site-config.ts` validiert. Blueprint-interne Metadaten liegen getrennt in `src/config/blueprint-metadata.ts` und duerfen nicht als kundenseitige Konfiguration behandelt werden.

Modelliert sind aktuell:

- Site-Name, Beschreibung, Base URL, Sprache und Locale.
- SEO-Defaults inklusive OG-Bild, Theme-Color und Manifest-Daten.
- Kontakt mit mindestens E-Mail oder Telefon.
- optionale Adresse.
- Navigation und globale CTA.
- optionales Business-Profil inklusive optionaler Structured-Data-Ausgabe.
- Header-, Footer- und Motion-Konfiguration.

## Projektinitialisierung

Neue Projekte werden dateibasiert initialisiert. Der erste Lauf ist immer eine Vorschau:

```bash
npm run init:project -- --input ./project-input.json
```

Schreiben ist nur mit explizitem Flag moeglich:

```bash
npm run init:project -- --input ./project-input.json --write
```

Der Initialisierer darf ausschliesslich `src/config/site.ts` und `package.json` veraendern. Er nutzt zentrale Blueprint-Metadaten, blockiert bekannte Demo-Werte, schuetzt bereits individualisierte Ziele und rollt bei Schreibfehlern zurueck.

## Dokumentation

Wichtige Dokumente:

- `AGENTS.md`: verbindliche Arbeitsregeln fuer Codex-Aufgaben.
- `docs/initialization.md`: Initialisierungsvertrag fuer abgeleitete Projekte.
- `docs/01-architecture.md`: technische Architektur und Trennung der Verantwortlichkeiten.
- `docs/04-components.md`: Komponenten- und Section-Vertrag.
- `docs/07-agent-readiness.md`: Regeln fuer spaetere Agentenoperationen.
- `docs/blueprint-extraction-report.md`: Audit und Plan fuer die Blueprint-Extraction.
- `docs/implementation/043-blueprint-config-init-foundation.md`: Umsetzung der Phase-1-Foundation.

## Veroeffentlichungsstatus

Eine erfolgreiche technische Initialisierung ist keine Veroeffentlichungsfreigabe. Rechtstexte, Datenschutz, finale Inhalte, Medien, Branding, Deployment-Konfiguration und fachliche Aussagen benoetigen weiterhin menschliche Pruefung und Freigabe.
