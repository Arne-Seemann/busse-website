# 016: Dateibasierter Projektinitialisierer

## Ziel

Ziel dieses Schritts war ein sicherer dateibasierter Initialisierer fuer abgeleitete Kundenprojekte. Er liest eine explizit angegebene JSON-Datei, validiert sie mit `projectInitializationSchema`, erzeugt deterministische Zielinhalte und schreibt standardmaessig nichts.

## Ausgangslage

Das Blueprint hatte bereits eine globale Site-Konfiguration, ein produktives Site-Schema, ein separates Initialisierungsschema und eine Placeholder-Pruefung. Es fehlte noch ein kontrollierter Mechanismus, der eine Initialisierungseingabe in konkrete Dateiupdates ueberfuehrt.

## Betroffene Dateien

Angelegt:

- `scripts/init-project.mjs`
- `docs/implementation/016-file-based-project-initializer.md`

Geaendert:

- `package.json`
- `src/schemas/project-initialization.ts`
- `AGENTS.md`
- `docs/initialization.md`
- `docs/06-development-workflow.md`
- `docs/07-agent-readiness.md`

Nicht geaendert durch den Initialisierer selbst:

- `package-lock.json`
- `src/pages/**`
- `src/components/**`
- `src/layouts/**`
- `src/styles/**`
- `src/schemas/**`
- `docs/**`
- `scripts/check-placeholders.mjs`

## CLI-Architektur

Der Initialisierer ist ein eigenstaendiges Node-Script ohne neue Abhaengigkeiten. Er wird ueber `npm run init:project` aufgerufen. Der Repository-Stamm wird relativ zur Position von `scripts/init-project.mjs` bestimmt, nicht allein ueber `process.cwd()`.

Der Eingabepfad wird relativ zum aktuellen Arbeitsverzeichnis oder absolut interpretiert. Die Ausgabe bevorzugt bereinigte relative Pfade.

## Laden des TypeScript-Schemas

Die Umgebung verwendet Node `v24.14.1`. Das npm-Script nutzt deshalb:

```bash
node --experimental-strip-types scripts/init-project.mjs
```

Damit kann das Script `src/schemas/project-initialization.ts` direkt importieren, ohne `tsx`, `ts-node` oder eine neue Build-Stufe einzufuehren. Dafuer wurde der interne Import im Initialisierungsschema auf `./site-config.ts` umgestellt. `npm run check` bestaetigt, dass Astro diese Form akzeptiert.

## Unterstuetzte Argumente

Unterstuetzt werden exakt:

- `--input <path>`
- `--write`
- `--force`
- `--skip-validation`
- `--help`

Unbekannte Argumente, fehlende Input-Werte, doppelte Input-Pfade, `--force` ohne `--write` und `--skip-validation` ohne `--write` blockieren mit Fehlercode.

## Eingabeverarbeitung

Das Script prueft, ob die Eingabe existiert, eine Datei ist, lesbar ist, gueltiges JSON enthaelt und als Wurzel ein Objekt besitzt. Danach wird die Eingabe vollstaendig mit `projectInitializationSchema` validiert.

Zod-Fehler werden deterministisch nach Feldpfad und Meldung sortiert und mit Feldpfad ausgegeben.

## Repository-Vorpruefung

Vor Vorschau und Schreiben werden geprueft:

- `src/config/site.ts`
- `src/schemas/site-config.ts`
- `src/schemas/project-initialization.ts`
- `package.json`
- `scripts/check-placeholders.mjs`
- erwartete Kernscripts in `package.json`
- syntaktisch gueltiges `package.json`
- lesbarer aktueller Paketname
- grobe erwartete Struktur von `src/config/site.ts`

Die Vorpruefung verhindert Schreiblaeufe auf einer deutlich unbekannten Struktur, ohne eine fragile exakte Dateikopie zu erzwingen.

## Ziel-Allowlist

Die erste Version darf ausschliesslich schreiben:

- `src/config/site.ts`
- `package.json`

Die Eingabedatei bestimmt niemals Zielpfade. Vor jedem Schreiben wird geprueft, dass der Zielpfad exakt erlaubt ist, innerhalb des Repositorys liegt und kein symbolischer Link ist.

## Erzeugung von `site.ts`

`src/config/site.ts` wird deterministisch aus dem validierten `siteConfig` erzeugt. Die Datei importiert `siteConfigSchema` und exportiert ausschliesslich die validierte `siteConfig`:

```ts
import { siteConfigSchema } from "../schemas/site-config";

export const siteConfig = siteConfigSchema.parse({ ... });
```

Das Objekt wird mit `JSON.stringify(value, null, 2)` serialisiert. Fehlende optionale Felder werden nicht erfunden, Array-Reihenfolgen bleiben erhalten und die Datei endet mit einem Zeilenumbruch.

## Aenderung von `package.json`

Der Initialisierer parst `package.json`, ersetzt nur `name` durch `project.packageName` und schreibt alle anderen Felder aus dem bestehenden Objekt fort. Bestehende Scripts, Dependencies, Version, `private`, Engines und weitere Metadaten bleiben semantisch erhalten.

Der neue Script-Eintrag `init:project` wurde in dieser Implementierungsiteration bewusst ergaenzt.

## Entscheidung zu `package-lock.json`

Der aktuelle `package-lock.json` enthaelt den Root-Paketnamen. Der Initialisierer veraendert den Lockfile dennoch nicht direkt. Diese Entscheidung vermeidet eigene Lockfile-Manipulation und haelt die erste Version auf die erlaubten Zielpfade begrenzt.

Nach einem echten Paketnamenwechsel muss der Lockfile separat synchronisiert werden, etwa in einer eigenen Folgeaufgabe oder durch einen bewusst ausgefuehrten npm-Lockfile-Abgleich. Der Initialisierer meldet diese Aufgabe im Ergebnisbericht.

## Vorschau

Ohne `--write` gibt das Script eine Vorschau aus und schreibt keine Dateien. Die Vorschau enthaelt Modus, Eingabepfad, validierten Paketnamen, geplante Dateien und eine kompakte Feldzusammenfassung.

Das vollstaendige generierte `site.ts` wird nicht ausgegeben.

## Ueberschreibschutz

Der Schutz wird dateibezogen bewertet. `package.json` darf ohne `--force` nur geschrieben werden, wenn der aktuelle Paketname noch der Blueprint-Demo-Name ist oder die Datei bereits dem Zielinhalt entspricht. `src/config/site.ts` darf ohne `--force` nur geschrieben werden, wenn bekannte Blueprint-Site- oder Kontaktwerte noch vorhanden sind oder die Datei bereits dem Zielinhalt entspricht.

Bereits abweichend individualisierte Zielwerte blockieren einen Schreibvorgang ohne `--force`.

## Idempotenz

Ein wiederholter Schreiblauf mit identischer Eingabe erkennt, dass beide Zielinhalte bereits dem generierten Zustand entsprechen. Es wird nichts erneut geschrieben und der Status lautet `Bereits im Zielzustand`.

## Atomare Schreibstrategie

Pro Datei wird eine temporaere Datei im jeweiligen Zielverzeichnis geschrieben und anschliessend per `rename` auf den Zielpfad verschoben. Es werden keine dauerhaften `.bak`-Dateien erzeugt.

## Rollback bei Schreibfehlern

Originalinhalte werden vor dem Schreiben im Speicher gehalten. Wenn das Schreiben einer spaeteren Datei scheitert, werden bereits geschriebene Dateien aus dem Speicher wiederhergestellt und temporaere Dateien entfernt.

Nachgelagerte Validierungsfehler fuehren bewusst nicht zu einem automatischen Rollback, weil die geschriebenen Dateien syntaktisch korrekt sein koennen und fuer Diagnose erhalten bleiben sollen.

## Nachgelagerte Validierung

Nach einem erfolgreichen Schreibvorgang laufen standardmaessig:

```bash
npm run check
npm run build
npm run check:placeholders
```

`npm run check:release` wird nicht automatisch ausgefuehrt, weil Rechtsseiten weiterhin erwartete Release-Blocker sein koennen. `--skip-validation` ueberspringt nur diese nachgelagerten Projektbefehle.

## Ergebnisstatus

Statuswerte:

- `Vorschau erfolgreich`
- `Technisch initialisiert`
- `Bereits im Zielzustand`
- `Blockiert`
- `Dateien geschrieben, Validierung fehlgeschlagen`

Der Initialisierer behauptet nie `Veroeffentlichungsbereit`.

## Exit-Codes

Es wird ein einfaches System verwendet:

- `0`: erfolgreicher Hilfe-, Vorschau-, Schreib- oder idempotenter Lauf.
- `1`: Eingabe-, Repository-, Sicherheits-, Schreib- oder Validierungsfehler.

## Sicherheitsgrenzen

Der Initialisierer erzeugt keine Rechtstexte, keine redaktionellen Seiteninhalte, keine Logos, keine Medien und keine externen Dienstekonfigurationen. Er liest und veraendert die Eingabedatei nicht. Er erzeugt keine persistente Statusdatei und keine Backup-Dateien.

Shell-Befehle werden nur fuer feste nachgelagerte npm-Scripts mit Argumentarrays ausgefuehrt. Eingabewerte werden nicht in Shell-Befehle eingesetzt.

## Agentenfaehigkeit

Agenten muessen zuerst den Vorschaumodus ausfuehren. `--write` braucht eine klare Arbeitsabsicht, `--force` darf nicht standardmaessig verwendet werden und `--skip-validation` braucht eine dokumentierte Begruendung.

Abweichende kundenspezifische Werte duerfen nicht still ueberschrieben werden. Rechtsseiten, Startseiten-Demoinhalte und Placeholder-Regeln bleiben ausserhalb des Initialisierers.

## Tests

Im echten Blueprint wurden Hilfe, fehlendes Input-Argument, unbekanntes Argument, ungueltiges JSON, Schemafehler und valide Vorschau geprueft. Hashes von `src/config/site.ts` und `package.json` blieben im Vorschaumodus unveraendert.

Schreibtests wurden in einer temporaeren Repository-Kopie ausgefuehrt:

- Schreiblauf mit gueltiger Eingabe und `--skip-validation`,
- erzeugte `site.ts` und `package.json` geprueft,
- idempotenter zweiter Lauf,
- blockierte abweichende Reinitialisierung ohne `--force`,
- bewusste Ueberschreibung mit `--force`,
- Rollback bei kontrolliertem Schreibfehler der zweiten Datei.

Die temporaere Kopie und Eingabedateien wurden entfernt.

## Grenzen

- Es gibt noch keine persistente Beispiel-Eingabedatei.
- Es gibt noch keine automatisierten Unit- oder Integrationstests.
- `package-lock.json` wird nicht automatisch synchronisiert.
- `README.md` wird noch nicht aktualisiert.
- Redaktionelle Demo-Inhalte und Rechtsseiten bleiben manuelle Aufgaben.
- Der Placeholder-Check prueft weiterhin nicht `package.json`.

## Offene Punkte

- Beispiel-Eingabedatei und Nutzungsanleitung koennen ergaenzt werden.
- Automatisierte Tests fuer Schema und Initialisierer sollten folgen.
- Eine separate Lockfile-Synchronisationsentscheidung ist sinnvoll.
- CI-Integration der bestehenden Checks steht noch aus.

## Naechster Schritt

Der naechste sinnvolle Schritt ist die Ergaenzung einer neutralen Beispiel-Eingabedatei und Nutzungsanleitung. Damit wird die neue CLI fuer Menschen und Agenten leichter korrekt nutzbar, ohne bereits weitere Automatisierung einzufuehren.