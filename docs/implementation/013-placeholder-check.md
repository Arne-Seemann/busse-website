# 013: Platzhalterpruefung

## Ziel

Dieser Schritt implementiert einen einfachen, deterministischen Pruefmechanismus zur Erkennung bekannter Blueprint-Platzhalter. Beim Ableiten eines Kundenprojekts sollen Demo- und Platzhalterwerte vor einer produktiven Freigabe verlaesslich auffindbar sein.

## Ausgangslage

Das Blueprint enthaelt bewusst neutrale Demo-Werte in `src/config/site.ts` sowie unfertige Platzhalterseiten fuer Impressum und Datenschutz. Bisher gab es keinen automatisierten Check, der diese Werte gesammelt meldet oder im Release-Kontext blockiert.

## Betroffene Dateien

- `scripts/check-placeholders.mjs`
- `package.json`
- `AGENTS.md`
- `docs/00-project-overview.md`
- `docs/06-development-workflow.md`
- `docs/07-agent-readiness.md`
- `docs/implementation/013-placeholder-check.md`

## Architektur des Scripts

Das Script ist ein eigenstaendiges Node-Script ohne zusaetzliche Abhaengigkeiten. Es nutzt ausschliesslich Node-Bordmittel wie `node:fs/promises`, `node:path`, `node:url` und `node:process`. Es arbeitet nur lesend und veraendert keine Dateien.

## Pruefbereiche

Geprueft werden relevante Projektbereiche:

- `src/`
- `public/`, falls vorhanden

## Ausgeschlossene Bereiche

Ausgeschlossen sind `node_modules`, `dist`, `.git`, `.astro`, `docs/` und das Pruefscript selbst. Dokumentation wird bewusst nicht durchsucht, weil sie die Beispielwerte und Regelbeschreibungen absichtlich enthaelt.

## Unterstuetzte Dateitypen

Geprueft werden nur bekannte textbasierte Dateitypen: `.astro`, `.ts`, `.tsx`, `.js`, `.mjs`, `.cjs`, `.json`, `.md`, `.mdx`, `.html`, `.css`, `.txt` und `.xml`. Unbekannte Dateien und Binaerdateien werden nicht als Text behandelt.

## Regelstruktur

Regeln sind zentral im Script definiert und enthalten stabile `id`, Beschreibung, globales Regex-Muster, Schweregrad und optional eine Dateieinschraenkung. Die Regeldefinitionen werden vor der Ausfuehrung validiert.

## Konkrete Regeln

Implementiert sind:

- `placeholder-email` fuer `kontakt@example.com`
- `placeholder-phone` fuer die Blueprint-Telefonnummer `+49 000 000000` und normalisierte Variante `+49000000000`
- `placeholder-site-name` fuer `Website Blueprint`
- `placeholder-imprint` fuer den eindeutigen Impressums-Platzhalterhinweis
- `placeholder-privacy` fuer den eindeutigen Datenschutz-Platzhalterhinweis
- `placeholder-imprint-noindex` fuer `noindex={true}` auf `src/pages/impressum.astro`
- `placeholder-privacy-noindex` fuer `noindex={true}` auf `src/pages/datenschutz.astro`

Eine separate Regel fuer den Kurznamen `Blueprint` wurde bewusst nicht eingefuehrt. Das Wort kommt in technischen Hinweisen und Blueprint-Beschreibungen legitim vor und waere ohne zusaetzlichen Kontext zu fehleranfaellig.

## Entscheidung zu maschinenlesbaren Markern

Es wurden keine neuen Marker wie `BLUEPRINT_PLACEHOLDER` eingefuehrt. Die aktuellen kritischen Platzhalter sind ueber konkrete Werte beziehungsweise charakteristische sichtbare Hinweise ausreichend stabil erkennbar. Neue Marker wuerden aktuell zusaetzlichen Markup- oder Kommentar-Churn erzeugen. Falls spaeter schwer erkennbare Platzhalterarten entstehen, koennen Marker als oeffentliche Agenten-Schnittstelle ergaenzt werden und muessen dann beim vollstaendigen Ersetzen entfernt werden.

## Informationsmodus

`npm run check:placeholders` ruft `node scripts/check-placeholders.mjs` auf. Gefundene Platzhalter werden mit Datei, Zeile, Regel-ID und Beschreibung ausgegeben. Der Modus endet mit Exit-Code `0`, auch wenn erwartete Blueprint-Platzhalter gefunden werden.

## Release-Modus

`npm run check:release` ruft `node scripts/check-placeholders.mjs --strict` auf. Kritische Treffer fuehren zu einem Exit-Code ungleich `0`. Das unveraenderte Blueprint darf aktuell im Release-Modus fehlschlagen, weil es bewusst Platzhalter enthaelt.

## Fundstellenausgabe

Jede Fundstelle enthaelt einen relativen Dateipfad, die Zeilennummer, die Regel-ID und eine kurze deutsche Beschreibung. Lange Dateiinhalte werden nicht ausgegeben.

## Deterministische Sortierung

Fundstellen werden deterministisch nach Dateipfad, Zeilennummer und Regel-ID sortiert. Dadurch bleibt die Ausgabe fuer Menschen, CI und spaetere Agenten stabil.

## Fehlerbehandlung

Unbekannte Argumente, ungueltige Regeldefinitionen und technische Leseprobleme werden als technische Fehler auf `stderr` ausgegeben und enden mit einem Fehlercode. Unterstuetzt werden nur `--strict` und `--help`.

## npm-Scripts

Neu hinzugefuegt wurden:

```bash
npm run check:placeholders
npm run check:release
```

`npm run build` und `npm run check` bleiben unveraendert und fuehren den strengen Modus nicht automatisch aus.

## Integration in den Workflow

Waehrend der Blueprint-Entwicklung dient der Informationsmodus der Uebersicht. Vor einer Kundenveroeffentlichung muss der Release-Modus erfolgreich sein. Ein erfolgreicher Lauf bestaetigt nur, dass bekannte technische Blueprint-Platzhalter nicht mehr gefunden wurden.

## Agentenfaehigkeit

Ein spaeterer Agent kann den Release-Check vor Freigabe ausfuehren und die Fundstellen gezielt bearbeiten. Treffer duerfen nicht durch Regelentfernung, Unterdrueckung oder Fake-Werte geloest werden. Neue Platzhalterarten muessen als neue Regeln dokumentiert werden.

## Grenzen der Pruefung

Die Pruefung erkennt ausschliesslich bekannte technische Blueprint-Platzhalter. Sie prueft nicht Richtigkeit echter Unternehmensdaten, Vollstaendigkeit von Kontaktangaben, rechtliche Vollstaendigkeit, Datenschutzkonformitaet, SEO-Qualitaet, externe Links, Existenz realer Firmen, Schreibfehler, inhaltliche Konsistenz, Sicherheit, Geheimnisse oder tatsaechlich eingesetzte Drittanbieter.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.
- `npm run check:placeholders` wurde ausgefuehrt und meldet die erwarteten Blueprint-Treffer mit Exit-Code `0`.
- `npm run check:release` wurde ausgefuehrt und endet im unveraenderten Blueprint erwartungsgemaess mit Fehlercode.
- `node scripts/check-placeholders.mjs --help` wurde ausgefuehrt und endet mit Exit-Code `0`.
- `node scripts/check-placeholders.mjs --unknown` wurde ausgefuehrt und endet erwartungsgemaess mit Fehlercode.

## Offene Punkte

- Es gibt noch keine automatische Ersetzung von Platzhaltern.
- Es gibt keinen Projektinitialisierer.
- Es gibt keine CI-Integration.
- Es gibt keine AST-basierte Analyse.

## Naechster Schritt

Als naechster Schritt sollte ein Initialisierungskonzept fuer neue Kundenprojekte erstellt werden. Der Platzhaltercheck zeigt jetzt, welche Werte ersetzt werden muessen; ein Konzept kann definieren, wie diese Ersetzung kontrolliert geplant wird.