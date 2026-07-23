# Entwicklungsworkflow


## Vorgesehener Ablauf

1. Bestehende Dokumentation lesen.
2. Aenderung planen.
3. Aenderung moeglichst klein umsetzen.
4. Formatierung, Typecheck und Build pruefen.
5. Dokumentation aktualisieren.
6. Aenderungen zusammenfassen.


## Verfuegbare Scripts

Die folgenden Scripts sind aktuell in `package.json` vorhanden:

- `npm run dev`: startet `astro dev`.
- `npm run build`: startet `astro build`.
- `npm run preview`: startet `astro preview`.
- `npm run astro`: startet die Astro-CLI.
- `npm run check`: startet `astro check`.
- `npm run check:placeholders`: prueft bekannte Blueprint-Platzhalter im Informationsmodus.
- `npm run check:release`: prueft bekannte Blueprint-Platzhalter im strengen Release-Modus.


## Validierung

Relevante Aenderungen sollen mindestens mit `npm run check` und `npm run build` geprueft werden, sofern die lokale Umgebung dies zulaesst. Wenn ein Kommando fehlschlaegt, muss der Grund transparent dokumentiert werden.


## Dev Server

Beim Start des Dev Servers ist gemaess Projektanweisung der Hintergrundmodus zu verwenden:

```bash
astro dev --background
```

Der Hintergrundserver wird mit `astro dev stop`, `astro dev status` und `astro dev logs` verwaltet.




## Neues Kundenprojekt ableiten

Der verbindliche Initialisierungsvertrag steht in `docs/initialization.md`. Der grobe Ablauf ist:

1. Repository klonen.
2. Initialisierungsdaten erfassen.
3. globale Konfiguration aktualisieren.
4. technische Pruefungen ausfuehren.
5. redaktionelle und rechtliche Bearbeitung abschliessen.
6. Release-Check ausfuehren.
7. Freigabe und Deployment vorbereiten.

Technische Initialisierung und Veroeffentlichungsfreigabe sind getrennte Zustaende. Fehlende Kundendaten, Rechtsinhalte oder redaktionelle Inhalte duerfen nicht automatisch erfunden werden.
## Blueprint-Platzhalterpruefung

Waehrend der Blueprint-Entwicklung dient `npm run check:placeholders` zur transparenten Uebersicht ueber bekannte Demo- und Platzhalterwerte. Dieser Modus endet auch mit Treffern erfolgreich.

Vor einer Kundenveroeffentlichung muss `npm run check:release` erfolgreich sein. Das unveraenderte Blueprint darf aktuell im strengen Modus fehlschlagen, weil es bewusst Platzhalter enthaelt. Ein erfolgreicher Release-Check bestaetigt nur, dass die bekannten technischen Platzhalter nicht mehr gefunden wurden. Er bestaetigt keine inhaltliche, rechtliche, technische oder qualitative Vollstaendigkeit. Rechtstexte benoetigen weiterhin menschliche Pruefung.

Neue Platzhalterarten muessen als neue Regeln im Pruefscript ergaenzt und dokumentiert werden.

## Dokumentationspflicht

Jede wesentliche technische Aenderung muss die passende Dokumentation aktualisieren. Grosse Architekturentscheidungen werden als ADR in `docs/decisions/` dokumentiert.

## Dateibasierte Projektinitialisierung

Die aktuelle CLI fuer eine Projektinitialisierung arbeitet dateibasiert und startet immer mit einer Vorschau:

```bash
npm run init:project -- --input ./project-input.json
```

Erst nach Pruefung der Vorschau darf ein schreibender Lauf ausgefuehrt werden:

```bash
npm run init:project -- --input ./project-input.json --write
```

Der Schreibmodus veraendert aktuell nur `src/config/site.ts` und `package.json`. `--force` darf nur nach bewusster Pruefung bereits vorhandener Werte genutzt werden. `--skip-validation` darf nur mit `--write` verwendet werden und ueberspringt ausschliesslich die nachgelagerten Projektbefehle, nicht die Eingabe- oder Sicherheitsvalidierung.

## Initialisierung mit Beispielvorlage

Die Beispielstruktur fuer Eingaben liegt in `project-input.example.json`. Fuer ein konkretes Projekt zuerst eine lokale Arbeitskopie erstellen, zum Beispiel `project-input.json`, und alle Beispielwerte ersetzen. Die Arbeitskopie ist standardmaessig ignoriert.

Ablauf:

```bash
npm run init:project -- --input ./project-input.json
npm run init:project -- --input ./project-input.json --write
npm install --package-lock-only --ignore-scripts
npm run check
npm run build
npm run check:placeholders
```

Die Vorschau ist der verpflichtende erste Schritt. `--force` und `--skip-validation` sind Ausnahmeoptionen und sollen nicht im normalen Ablauf verwendet werden. Vor Veroeffentlichung bleibt `npm run check:release` erforderlich.
