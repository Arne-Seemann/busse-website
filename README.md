# Astro Website Blueprint

## Zweck

Dieses Repository ist ein wiederverwendbares Astro-Website-Blueprint fuer contentgetriebene Unternehmens- und Dienstleistungswebsites. Es enthaelt eine technische Demo, globale Konfiguration, grundlegende UI- und Layout-Komponenten sowie einen sicheren Projektinitialisierer.

Das Blueprint ist kein fertiges Kundenprojekt. Branding, Inhalte, Medien, SEO und Rechtstexte muessen fuer jedes abgeleitete Projekt geprueft und ersetzt werden.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Der Dev-Server soll gemaess Projektanweisung im Hintergrundmodus genutzt werden, wenn er durch Codex gestartet wird:

```bash
astro dev --background
```

## Kundenprojekt Initialisieren

Ausgangspunkt ist die Beispielstruktur:

```bash
cp project-input.example.json project-input.json
```

Unter Windows kann die Datei auch manuell kopiert werden. Die konkrete `project-input.json` ist standardmaessig ignoriert und soll mit echten, freigegebenen oeffentlichen Projektdaten befuellt werden. Sie darf keine Geheimnisse, Tokens, Passwoerter oder privaten internen Informationen enthalten.

Immer zuerst die Vorschau ausfuehren:

```bash
npm run init:project -- --input ./project-input.json
```

Erst nach gepruefter Vorschau schreiben:

```bash
npm run init:project -- --input ./project-input.json --write
```

Die ausfuehrliche Anleitung steht in `docs/initialization.md`.

## Pruefungen

```bash
npm run check
npm run build
npm run check:placeholders
npm run check:release
```

`npm run check:placeholders` zeigt bekannte Blueprint-Platzhalter im Informationsmodus. `npm run check:release` muss vor einer Veroeffentlichung erfolgreich sein, darf im unveraenderten Blueprint aber erwartbar fehlschlagen.

## Dokumentation

Wichtige Dokumente:

- `AGENTS.md`: verbindliche Arbeitsregeln fuer Codex-Aufgaben.
- `docs/initialization.md`: Initialisierungsvertrag und Nutzungsanleitung.
- `docs/01-architecture.md`: technische Architektur.
- `docs/05-content-model.md`: globale Konfiguration und Inhaltsmodell.
- `docs/07-agent-readiness.md`: Regeln fuer spaetere Agentenoperationen.

## Wichtiger Veroeffentlichungsstatus

Die Rechtsseiten `/impressum` und `/datenschutz` sind technische Platzhalter mit `noindex`. Die Startseite enthaelt Demo-Inhalte. Ein erfolgreicher technischer Initialisierungslauf bedeutet nicht, dass ein Kundenprojekt veroeffentlichungsbereit ist.