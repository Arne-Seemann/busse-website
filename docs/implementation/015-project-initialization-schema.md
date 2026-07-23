# 015: Eingabeschema fuer Projektinitialisierung

## Ziel

Ziel dieses Schritts war ein eigenstaendiges Zod-Schema fuer die spaetere dateibasierte Projektinitialisierung. Das Schema soll Projektmetadaten getrennt vom produktiven Site-Modell halten, das bestehende `siteConfigSchema` wiederverwenden und bekannte Blueprint-Demowerte als Initialisierungseingabe ablehnen.

Es wurde kein Initialisierungsscript, keine CLI und keine Eingabedatei implementiert.

## Ausgangslage

Die globale Website-Konfiguration wird bereits in `src/config/site.ts` gepflegt und durch `src/schemas/site-config.ts` validiert. Der Placeholder-Check erkennt bekannte Blueprint-Werte in `src/`, laeuft im Informationsmodus erfolgreich und schlaegt im Release-Modus fuer das unveraenderte Blueprint erwartbar fehl.

`package.json` verwendet aktuell den Demo-Paketnamen `baumpflege-website`. Das Initialisierungskonzept in `docs/initialization.md` sah als naechsten Schritt ein separates Eingabeschema vor.

## Betroffene Dateien

Angelegt:

- `src/schemas/project-initialization.ts`
- `docs/implementation/015-project-initialization-schema.md`

Geaendert:

- `AGENTS.md`
- `docs/initialization.md`
- `docs/05-content-model.md`
- `docs/07-agent-readiness.md`

Nicht geaendert:

- `src/config/site.ts`
- `src/schemas/site-config.ts`
- `package.json`
- `README.md`
- `scripts/check-placeholders.mjs`

## Schemaarchitektur

Das neue Schema hat zwei Ebenen:

```ts
{
  project: projectMetadataSchema,
  siteConfig: siteConfigSchema,
}
```

`project` enthaelt technische Initialisierungsmetadaten. `siteConfig` bleibt das produktive globale Website-Modell und wird direkt ueber das bestehende `siteConfigSchema` validiert.

## Wiederverwendung des Site-Schemas

`projectInitializationSchema` importiert `siteConfigSchema` aus `src/schemas/site-config.ts`. Die bestehenden Regeln fuer Site-Metadaten, Locale, URL, Business-Daten, Kontakt, Adresse, Navigation und Standard-CTA werden dadurch nicht kopiert.

Das produktive Site-Schema wurde nicht erweitert, weil Initialisierungsmetadaten keine Website-Inhalte sind.

## Projektmetadaten

Aktuell ist nur `project.packageName` modelliert. Ein separates Feld fuer einen menschlich lesbaren Projektbezeichner wurde nicht eingefuehrt, weil `siteConfig.site.name` diesen Zweck fuer den aktuellen Blueprint ausreichend erfuellt.

## Paketnamensregeln

`project.packageName` wird per `.trim()` normalisiert und danach validiert. Gueltig sind nur ungescopte npm-Paketnamen mit Kleinbuchstaben, Ziffern und einzelnen Bindestrichen.

Regeln:

- nicht leer nach dem Trimmen,
- maximal 214 Zeichen,
- keine Leerzeichen,
- keine Grossbuchstaben,
- kein Scope,
- kein fuehrender oder abschliessender Bindestrich,
- keine aufeinanderfolgenden Bindestriche,
- keine bekannten Demo-Namen wie `baumpflege-website` oder `website-blueprint`.

## Normalisierung

Die Normalisierung bleibt bewusst verlustarm. Der Paketname wird nur getrimmt. Das Schema erzeugt keine Slugs, ersetzt keine Umlaute, wandelt keine Grossbuchstaben um und entfernt keine Sonderzeichen.

Damit muss ein Mensch oder Agent einen bewusst gueltigen Wert bereitstellen und es entstehen keine stillen Kollisions- oder Bedeutungsverluste.

## Ausschluss bekannter Blueprint-Werte

Das Initialisierungsschema lehnt bekannte Blueprint-Demowerte ab, die fuer eine neue Kundeninitialisierung ungeeignet sind:

- Demo-Site-Name,
- Demo-Kontakt-E-Mail,
- Demo-Telefonnummer in dekorierter und normalisierter Form,
- Demo-Paketnamen.

Die Demo-Werte werden im Schema so abgelegt, dass der bestehende Placeholder-Check keine zusaetzlichen Treffer in `src/` erzeugt.

## Navigation-Duplikatregel

Das Schema verbietet exakt doppelte Navigationseintraege mit gleichem `label` und gleichem `href`. Doppelte Labels oder doppelte Ziele werden nicht generell verboten, weil dies in einzelnen Projekten bewusst sinnvoll sein kann.

Die Existenz interner Hashziele wird nicht im Eingabeschema geprueft. Das gehoert zur spaeteren Repository- oder Ergebnisvalidierung.

## Oeffentliche Exporte und Typen

Exportiert werden:

- `projectMetadataSchema`
- `projectInitializationSchema`
- `ProjectMetadata`
- `ProjectInitializationInput`

Die Typen werden mit `z.infer` aus Zod abgeleitet. Es gibt keine duplizierten manuellen Interfaces.

## Fehlerstrategie

Die Fehlermeldungen sind englisch formuliert, passend zum bestehenden `siteConfigSchema`. Zentrale Sonderregeln haben spezifische Meldungen fuer Paketnamen, bekannte Blueprint-Werte und doppelte Navigationseintraege.

Zod liefert Pfade wie `project.packageName`, `siteConfig.contact.email` oder `siteConfig.navigation.1`, damit ein spaeterer Initialisierer Fehler gezielt ausgeben kann.

## Test- und Validierungsstrategie

Es wurde kein Testframework eingefuehrt. Die Laufzeitfaelle wurden mit einer temporaeren Node-Pruefdatei und einer temporaeren Node-kompatiblen Schemakopie ausgefuehrt, weil Node direkte `.ts`-Imports mit den Astro-ueblichen extensionless Imports nicht ohne Weiteres aufloest.

Gepruefte Laufzeitfaelle:

- gueltiger Paketname und vollstaendige gueltige Site-Konfiguration,
- ungueltiger Paketname `Musterbetrieb Website`,
- gesperrter Demo-Paketname aus `package.json`,
- gesperrte Blueprint-E-Mail,
- gesperrte Demo-Telefonnummer in `contact.phone`,
- gesperrte Demo-Telefonnummer in `contact.phoneDisplay`,
- gesperrter Demo-Site-Name,
- exakt doppelte Navigationseintraege.

Die temporaeren Dateien wurden nach der Pruefung entfernt. Dauerhafte automatisierte Unit-Tests sollten erst mit einer bewusst eingefuehrten Teststrategie folgen.

## Verhaeltnis zum Placeholder-Check

Der Placeholder-Check und das Initialisierungsschema pruefen teilweise dieselben bekannten Demo-Werte aus unterschiedlichen Perspektiven. Eine kleine Duplizierung wurde bewusst akzeptiert, weil das vorhandene Node-Script und das TypeScript-/Zod-Schema unterschiedliche Laufzeitkontexte haben.

Wenn neue kritische Blueprint-Platzhalter eingefuehrt werden, muss entschieden werden, ob sie sowohl im Release-Check als auch im Initialisierungsschema abgebildet werden muessen.

## Agentenfaehigkeit

Ein spaeterer Agent muss Eingabedaten vor jeder Dateioperation vollstaendig mit `projectInitializationSchema` validieren. Validierungsfehler duerfen nicht durch Schemaaenderungen umgangen werden.

Das Schema verarbeitet nur oeffentliche Website-Daten und Projektmetadaten. Geheimnisse, Rechtstexte, Datenschutzbewertungen und redaktionelle Vollstaendigkeit bleiben ausserhalb des Schemas. Eine erfolgreiche Schema-Validierung ist keine Veroeffentlichungsfreigabe.

## Grenzen

Das Schema prueft nicht:

- ob interne Hashziele im HTML existieren,
- ob Routen tatsaechlich gebaut werden,
- ob Rechtstexte vorhanden oder geprueft sind,
- ob Demo-Seitentexte redaktionell ersetzt wurden,
- ob Unternehmensdaten inhaltlich richtig sind,
- ob externe Links funktionieren,
- ob das Projekt veroeffentlichungsbereit ist.

Diese Punkte bleiben Aufgabe von Repository-Validierung, Placeholder-Check, Release-Prozess und menschlicher Freigabe.

## Offene Punkte

- Es gibt noch keinen dateibasierten Initialisierer.
- Es gibt noch keine persistente Beispiel-Eingabedatei.
- Es gibt noch keine automatisierten Unit-Tests fuer die Schemafaelle.
- Rechtsseiten und sichtbare Demo-Inhalte bleiben weiterhin Release-Blocker beziehungsweise redaktionelle Aufgaben.

## Naechster Schritt

Der naechste sinnvolle Schritt ist die Implementierung eines dateibasierten Projektinitialisierers, der eine Eingabedatei gegen `projectInitializationSchema` validiert, eine Aenderungsvorschau erzeugt und zunaechst nur die dokumentierten erlaubten Dateien schreibt.