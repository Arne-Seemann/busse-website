# 017: Beispiel-Eingabe und Initialisierungsanleitung

## Ziel

Ziel dieses Schritts war eine neutrale, validierbare Beispiel-Eingabedatei fuer den dateibasierten Projektinitialisierer sowie eine klare Nutzungsanleitung. Die Initialisierungslogik wurde nicht erweitert.

## Ausgangslage

Der Initialisierer `scripts/init-project.mjs` konnte bereits eine JSON-Datei lesen, mit `projectInitializationSchema` validieren, eine Vorschau ausgeben und mit `--write` ausschliesslich `src/config/site.ts` und `package.json` schreiben. Es fehlte eine versionierte Beispielstruktur und eine kurze praktische Anleitung fuer Menschen und Agenten.

## Betroffene Dateien

Angelegt:

- `project-input.example.json`
- `docs/implementation/017-initialization-example-and-guide.md`

Geaendert:

- `.gitignore`
- `README.md`
- `AGENTS.md`
- `CLAUDE.md`
- `docs/00-project-overview.md`
- `docs/02-project-structure.md`
- `docs/initialization.md`
- `docs/06-development-workflow.md`
- `docs/07-agent-readiness.md`

## Aufbau der Beispieldatei

`project-input.example.json` nutzt die vom Initialisierungsschema erwartete Struktur:

```json
{
  "project": {},
  "siteConfig": {}
}
```

`project.packageName` enthaelt einen gueltigen ungescopten Paketnamen. `siteConfig` enthaelt Site-Metadaten, Business-Daten, Kontakt, Navigation und Standard-CTA entsprechend `siteConfigSchema`.

## Wahl der Beispieldaten

Die Daten sind neutral und fiktiv. Verwendet werden reservierte Beispieldomain-Daten wie `example.org` und eine syntaktische Telefonnummer. Bekannte Blueprint-Werte wie der Demo-Site-Name, `kontakt@example.com`, die Demo-Telefonnummer und der aktuelle Demo-Paketname werden nicht verwendet.

Die Beispieldatei ist keine produktive Kundenkonfiguration und keine Quelle fuer Geheimnisse.

## Umgang mit optionalen Feldern

Die optionale Adresse wird bewusst weggelassen. Dadurch zeigt das Beispiel, dass optionale Daten nicht mit Fake-Werten gefuellt werden muessen.

Dokumentiert wurde, dass optionale Felder wie `site.shortName`, `site.url`, `business.legalName`, `business.tagline`, `contact.phoneDisplay` und `address` vollstaendig fehlen duerfen. Leere Strings sind kein Ersatz fuer fehlende Werte.

## Versionskontrollstrategie

`project-input.example.json` wird versioniert. Eine konkrete Arbeitsdatei `project-input.json` wird in `.gitignore` ignoriert.

Grund: Die Eingabe enthaelt zwar nur oeffentliche Daten, ist aber ein projektspezifisches Arbeitsartefakt. Nach erfolgreicher Initialisierung sind `src/config/site.ts` und `package.json` die relevanten Quellen der Wahrheit. Eine zweite dauerhaft gepflegte Datenquelle soll vermieden werden.

## Quelle der Wahrheit

Vor der Initialisierung ist `project-input.json` die Eingabequelle fuer den Initialisierungslauf. Nach erfolgreicher Initialisierung sind `src/config/site.ts` und `package.json` massgeblich. Der Initialisierer synchronisiert die Eingabedatei nicht bidirektional.

## Dokumentierter CLI-Ablauf

Dokumentiert wurde:

```bash
npm run init:project -- --input ./project-input.json
npm run init:project -- --input ./project-input.json --write
npm install --package-lock-only --ignore-scripts
npm run check
npm run build
npm run check:placeholders
```

Die Vorschau ist der verpflichtende erste Schritt.

## Flag-Erklaerungen

`--write` aktiviert Schreiboperationen an den zwei erlaubten Zielpfaden. `--force` ist nur fuer bewusst gepruefte Ueberschreibungen bereits individualisierter Werte gedacht. `--skip-validation` ueberspringt ausschliesslich nachgelagerte Projektbefehle und nicht die Eingabe-, Repository- oder Sicherheitspruefungen.

## Lockfile-Strategie und Test

Der Initialisierer aendert `package-lock.json` nicht. Der aktuelle Lockfile enthaelt den Root-Paketnamen an `name` und `packages[""].name`.

In einer temporaeren Repository-Kopie wurde getestet:

1. Initialisierer mit Beispiel-Eingabe und `--write --skip-validation` ausfuehren.
2. Lockfile vor Synchronisierung pruefen.
3. `npm install --package-lock-only --ignore-scripts` ausfuehren.
4. Lockfile danach pruefen.

Beobachtung: Der Root-Paketname wurde im Lockfile auf den neuen Paketnamen synchronisiert. Dependency-Versionen blieben unveraendert.

## README-Entscheidung

Der vorhandene README war noch der Astro-Startertext. Er wurde durch ein knappes Blueprint-README ersetzt. Das README enthaelt Zweck, lokale Entwicklung, Initialisierung, zentrale Pruefkommandos, Dokumentationsverweise und den wichtigen Hinweis, dass Rechtsseiten und Demo-Inhalte nicht veroeffentlichungsfertig sind.

Die ausfuehrliche Anleitung bleibt in `docs/initialization.md`.

## Agentenfaehigkeit

Agenten sollen `project-input.example.json` nur als Vorlage verwenden. Beispielwerte muessen geprueft und ersetzt werden. Vor jedem Schreibmodus ist eine Vorschau auszufuehren. Eine konkrete `project-input.json` ist keine dauerhafte zweite Quelle der Wahrheit. `--force` und `--skip-validation` sind Ausnahmeoptionen.

## Validierung

Geprueft wurden:

- Vorschau mit `project-input.example.json`,
- Hashes von `src/config/site.ts` und `package.json` vor und nach der Vorschau,
- Gitignore-Verhalten fuer `project-input.json` und `project-input.example.json`,
- Lockfile-Synchronisierung in einer temporaeren Repository-Kopie,
- `npm run check`,
- `npm run build`,
- `npm run check:placeholders`,
- `npm run check:release` als erwarteter Release-Blocker.

## Grenzen

- Es gibt keine echte Kunden-Eingabedatei.
- Es gibt keine automatische Lockfile-Synchronisierung im Initialisierer.
- Es gibt keine automatische README-Aktualisierung durch den Initialisierer.
- Rechtsseiten und Startseiten-Demoinhalte bleiben manuell.
- Es gibt noch keine automatisierte Testsuite.

## Offene Punkte

- Automatisierte Tests fuer Schema und Initialisierer fehlen.
- CI-Integration der vorhandenen Checks fehlt.
- Redaktionelle Demo-Inhalte werden noch nicht durch die Placeholder-Pruefung erkannt.
- Automatische Lockfile-Synchronisierung ist noch nicht entschieden.

## Naechster Schritt

Der naechste sinnvolle Schritt ist, automatisierte Tests fuer Initialisierungsschema und Initialisierer einzufuehren. Die Beispiel-Eingabe liefert dafuer jetzt einen stabilen positiven Testfall.