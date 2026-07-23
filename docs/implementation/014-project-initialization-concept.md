# 014: Initialisierungskonzept fuer Kundenprojekte

## Ziel

Dieser Schritt erarbeitet das Initialisierungskonzept fuer neue Kundenprojekte, die aus dem Website-Blueprint abgeleitet werden. Es wurde kein Initialisierungsscript implementiert.

## Ausgangslage

Das Blueprint besitzt eine validierte globale Konfiguration, eine Demostartseite, Header und Footer als Konfigurationsverbraucher, unfertige Rechtsplatzhalterseiten und einen automatisierten Platzhaltercheck. Ein Vertrag fuer die kontrollierte Ableitung eines Kundenprojekts fehlte noch.

## Untersuchte Dateien

Gelesen wurden `AGENTS.md`, `CLAUDE.md`, Projekt- und Architekturdokumentation, Implementierungsnotizen 009, 012 und 013, `src/config/site.ts`, `src/schemas/site-config.ts`, Startseite, Rechtsseiten, Header, Footer, `scripts/check-placeholders.mjs`, `package.json`, `tsconfig.json`, `README.md` und `astro.config.mjs`.

## Ist-Zustand

`npm run check:placeholders` meldet aktuell 8 erwartete Treffer in `src/config/site.ts`, `src/pages/datenschutz.astro` und `src/pages/impressum.astro`. `siteConfig` modelliert globale Website-, Business-, Kontakt-, Navigations- und CTA-Daten. Die Startseite enthaelt weiterhin seitenbezogene Demo-Inhalte. Header und Footer beziehen ihre globalen Daten aus `siteConfig`. Rechtsseiten bleiben unfertige Platzhalter mit `noindex`. `package.json` traegt noch den Paketnamen `baumpflege-website`. `README.md` ist noch die Astro-Starterdatei. `astro.config.mjs` enthaelt keinen Adapter, keine Site-URL und kein Deployment-Ziel.

## Getroffene Architekturentscheidungen

`docs/initialization.md` wurde als zentraler Initialisierungsvertrag angelegt. Die normale Initialisierung darf nur eine kleine Allowlist veraendern: `src/config/site.ts`, `package.json` und gegebenenfalls `README.md`. Das produktive `siteConfigSchema` wird nicht um reine Initialisierungsfelder erweitert. Projektmetadaten wie `project.packageName` gehoeren in eine spaetere separate Initialisierungsebene.

Technische Initialisierung und Veroeffentlichungsbereitschaft werden ausdruecklich getrennt. Rechtsseiten und redaktionelle Demo-Inhalte duerfen nicht automatisch fertiggestellt werden.

## Verworfene Alternativen

Ein interaktives Script wurde nicht umgesetzt, weil diese Aufgabe nur das Konzept fordert. Eine sofortige Eingabedatei oder ein Initialisierungsschema wurde ebenfalls nicht angelegt. CLI-Flags als erste Hauptschnittstelle wurden wegen komplexer strukturierter Daten wie Navigation nicht empfohlen. Neue Placeholder-Regeln fuer Demo-Startseitentexte wurden zurueckgestellt, bis ein redaktionelles Inhaltsmodell oder konkrete Ersetzungsregeln existieren.

## Geaenderte Dokumentation

- `docs/initialization.md` wurde angelegt.
- `docs/00-project-overview.md` wurde um Initialisierungsprozess und Zustandsabgrenzung ergaenzt.
- `docs/06-development-workflow.md` wurde um den Ablauf zum Ableiten eines Kundenprojekts ergaenzt.
- `docs/07-agent-readiness.md` wurde um Initialisierungsregeln fuer Agenten ergaenzt.
- `AGENTS.md` wurde um kompakte Regeln zur Projektinitialisierung ergaenzt.

## Offene Punkte

- Es gibt noch kein `scripts/init-project.mjs`.
- Es gibt noch kein Initialisierungsschema.
- Es gibt keine Beispiel-Eingabedatei.
- Es gibt keine automatische README-Aktualisierung.
- Es gibt keine CI-Integration der bestehenden Pruefungen.

## Empfehlung fuer die naechste Implementierung

Als naechster Schritt sollte ein Eingabeschema fuer die Projektinitialisierung implementiert werden. Das Schema kann `siteConfigSchema` fuer Site-Daten wiederverwenden und Projektmetadaten wie `packageName` separat validieren. Erst danach sollte ein dateibasierter Initialisierer Dateien schreiben.