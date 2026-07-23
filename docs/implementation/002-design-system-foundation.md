# 002: Designsystem-Fundament

## Ziel

Dieser Schritt legt das technische Fundament des Designsystems an. Umgesetzt wurden globale CSS-Grundlagen, semantische Design-Tokens, eine zentrale globale Stylesheet-Datei und die Einbindung in das bestehende Astro-Layout.

## Ausgangslage

Vor der Umsetzung gab es keine globale Stylesheet-Datei in `src/styles/`. `src/layouts/Layout.astro` enthielt nur eine kleine inline Style-Regel fuer `html` und `body`. `src/pages/index.astro` nutzt dieses Layout. Tailwind CSS ist weder in `package.json` noch in `astro.config.mjs` installiert oder konfiguriert.

Die vorhandenen Scripts in `package.json` waren `dev`, `build`, `preview` und `astro`. Ein eigenes `check`-Script war nicht vorhanden.

## Umsetzung

Angelegt wurden `src/styles/tokens.css` und `src/styles/global.css`. `global.css` importiert `tokens.css` und definiert eine kleine CSS-Baseline.

Das bestehende `src/layouts/Layout.astro` bindet `src/styles/global.css` zentral ein. Die inline Style-Regel wurde entfernt, weil diese Verantwortung jetzt in der globalen Baseline liegt. Das Layout bleibt bewusst minimal und enthaelt keine Navigation, keinen Header, keinen Footer und keine SEO-Abstraktion.

## Betroffene Dateien

- `src/styles/tokens.css`
- `src/styles/global.css`
- `src/layouts/Layout.astro`
- `docs/03-design-system.md`
- `docs/implementation/002-design-system-foundation.md`

## Entscheidungen

CSS Custom Properties bilden die oeffentliche Schnittstelle des Designsystems. Die Tokens sind semantisch benannt und verwenden vorlaeufige, zurueckhaltende Werte. Es wurden keine externen Schriftarten, keine neuen Abhaengigkeiten, kein Tailwind CSS und kein alternatives Styling-System eingefuehrt.

## Oeffentliche Schnittstelle der Tokens

Die oeffentliche Token-Schnittstelle umfasst Farben, Typografie, Abstaende, Groessen und Layout, Radien, Schatten sowie grundlegende Uebergangswerte. Komponenten sollen spaeter diese semantischen Tokens verwenden und keine parallelen Token-Systeme aufbauen.

## Barrierefreiheit

Die Baseline enthaelt sichtbare `:focus-visible`-Stile, erbt Schriftwerte fuer Formularelemente, setzt lesbare Standardfarben und beruecksichtigt `prefers-reduced-motion`. Fokusmarkierungen werden nicht global entfernt. Die vorlaeufigen Farbwerte sind in Richtung WCAG AA fuer normalen Text geplant und muessen bei Branding-Aenderungen erneut geprueft werden.

## Agentenfaehigkeit

Tokens besitzen stabile semantische Namen. Globale Aenderungen am Erscheinungsbild koennen dadurch kontrolliert an zentraler Stelle vorgenommen werden. Ein spaeterer Agent darf Token-Werte aendern, aber nicht ohne dokumentierte Entscheidung neue konkurrierende Token-Systeme einfuehren. Aenderungen an Token-Namen gelten als potenziell brechende Architekturentscheidung.

## Ausgefuehrte Pruefungen

`npx astro check` wurde geprueft. Das Kommando fordert die Installation von `@astrojs/check` und `typescript` an und wurde ohne Installation nicht als Script eingerichtet.

`npm run build` wurde erfolgreich ausgefuehrt.

## Offene Punkte

- `@astrojs/check` und `typescript` sind fuer einen expliziten Astro-Typecheck noch nicht installiert.
- Ein `check`-Script wurde deshalb nicht zu `package.json` hinzugefuegt.
- Finale Markenfarben, Typografieentscheidungen und konkrete Komponenten stehen noch aus.
- Dark Mode, Animationen und externe Schriftarten sind bewusst nicht umgesetzt.

## Naechster Schritt

Als naechster Schritt sollte eine kleine, grundlegende `Container`-Komponente in `src/components/layout/` implementiert werden, die die vorhandenen Container- und Abstandstokens nutzt.

## Spaeterer Hinweis

In Schritt 003 wurde Astro-Typechecking eingerichtet. Der in diesem Dokument beschriebene fehlende Typecheck galt fuer den Stand von Schritt 002. Ebenfalls wurde in Schritt 003 entschieden, die Container-Komponente als generischen Grundbaustein unter src/components/ui/ umzusetzen.

