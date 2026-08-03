# Projektinitialisierung

## Zweck

Dieses Dokument ist der zentrale Initialisierungsvertrag fuer neue Kundenprojekte, die aus diesem Website-Blueprint abgeleitet werden. Es beschreibt, welche Daten benoetigt werden, welche Dateien ein spaeterer Initialisierer veraendern darf, welche Werte abgeleitet werden koennen und welche Aufgaben bewusst manuell bleiben.

Die Initialisierung ueberfuehrt das Blueprint in ein eindeutig benanntes, technisch konsistentes Kundenprojekt. Sie ist keine Veroeffentlichungsfreigabe und ersetzt keine redaktionelle, rechtliche oder technische Pruefung.

## Aktueller Ist-Zustand des Blueprints

Der aktuelle Platzhaltercheck meldet im Informationsmodus 8 erwartete Treffer in 3 Dateien:

- `src/config/site.ts:5` mit `placeholder-site-name`
- `src/config/site.ts:14` mit `placeholder-email`
- `src/config/site.ts:15` mit `placeholder-phone`
- `src/config/site.ts:16` mit `placeholder-phone`
- `src/pages/datenschutz.astro:11` mit `placeholder-privacy-noindex`
- `src/pages/datenschutz.astro:21` mit `placeholder-privacy`
- `src/pages/impressum.astro:11` mit `placeholder-imprint-noindex`
- `src/pages/impressum.astro:21` mit `placeholder-imprint`

In `src/config/site.ts` sind aktuell modelliert: `site.name`, `site.shortName`, `site.description`, `site.locale`, `business.tagline`, `contact.email`, `contact.phone`, `contact.phoneDisplay`, `navigation` und `defaultCta`. `site.url`, `business.legalName` und `address` sind im Schema vorgesehen, aber im Blueprint nicht gesetzt.

Sichtbare Inhalte in `src/pages/index.astro` bleiben seitenbezogene Demo-Inhalte. Dazu gehoeren H1, Hero-Einleitung, Leistungsabschnitt, Card-Texte, Prozessschritte und CTA-Abschnittstexte. Diese Inhalte sind nicht Teil der globalen Initialisierungsdaten.

Header und Footer verbrauchen globale Konfigurationsdaten. Der Header nutzt Marke, Hauptnavigation und Standard-CTA. Der Footer nutzt Marke, Beschreibung beziehungsweise Tagline, Navigation, E-Mail, Telefon, optionale Adresse, rechtliche Platzhalterlinks und ein automatisch erzeugtes Copyright-Jahr.

`/impressum` und `/datenschutz` sind bewusst unfertige Blueprint-Platzhalterseiten mit `noindex={true}`. Sie bleiben nach einer rein technischen Initialisierung unfertig, bis freigegebene projektspezifische Rechtstexte vorliegen.

`package.json` enthaelt aktuell den Blueprint-bezogenen Paketnamen `baumpflege-website`. `README.md` ist noch die Astro-Starterdatei. `astro.config.mjs` enthaelt aktuell nur `defineConfig({})`, also keine Site-URL, keinen Adapter und kein Deployment-Ziel. `tsconfig.json` nutzt `astro/tsconfigs/strict` und definiert keine Pfad-Aliase.

## Initialisierungsphasen

### Phase 1: Projektdaten erfassen

Nur explizit bereitgestellte Daten werden erfasst. Fehlende Pflichtdaten fuehren zu einer klaren Blockade. Es werden keine Unternehmensdaten, Adressen, Telefonnummern, Leistungen, Rechtstexte oder Marketingaussagen geraten.

### Phase 2: Globale Konfiguration aktualisieren

`src/config/site.ts` wird auf Basis des bestehenden `siteConfigSchema` aktualisiert. Das Schema selbst wird in der normalen Initialisierung nicht erweitert.

### Phase 3: Projektmetadaten aktualisieren

Projektmetadaten wie `package.json` und gegebenenfalls `README.md` werden angepasst. Andere Paketfelder werden nicht ohne konkreten Bedarf veraendert.

### Phase 4: Blueprint-Inhalte pruefen

Seitenbezogene Demo-Inhalte in `src/pages/index.astro` werden identifiziert und im Bericht als redaktionelle Aufgabe markiert. Sie werden nicht automatisch aus Unternehmensname, Tagline oder Kontaktangaben generiert.

### Phase 5: Rechtliche Seiten behandeln

`/impressum` und `/datenschutz` bleiben Platzhalterseiten mit sichtbarem Hinweis und `noindex`, bis gepruefte und freigegebene Inhalte vorliegen. Ein technischer Initialisierer darf diese Punkte nicht automatisch loesen.

### Phase 6: Technische Validierung

Mindestens auszufuehren sind `npm run check`, `npm run build` und `npm run check:placeholders`. `npm run check:release` wird dokumentiert ausgefuehrt, darf nach rein technischer Initialisierung aber weiterhin wegen Rechts- oder redaktioneller Platzhalter fehlschlagen.

### Phase 7: Uebergabebericht erzeugen

Der Bericht dokumentiert veraenderte Dateien, aktualisierte Feldpfade, ausgelassene optionale Werte, Pruefergebnisse, verbleibende Platzhaltertreffer und den Status: technisch initialisiert oder veroeffentlichungsbereit.

## Datenkategorien

### Zwingende Initialisierungsdaten

Diese Daten werden fuer eine technische Initialisierung benoetigt:

- `site.name`: vollstaendiger oeffentlicher Website- oder Unternehmensname.
- `site.description`: globale Website-Beschreibung.
- `site.locale`: Locale, aktuell typischerweise `de-DE`.
- `contact.email`: oeffentliche Kontakt-E-Mail.
- `contact.phone`: oeffentliche Telefonnummer als maschinenlesbarer String.
- `navigation`: mindestens ein bestaetigter Navigationseintrag.
- `defaultCta.label`: sichtbarer Text des Standard-CTA.
- `defaultCta.href`: Ziel des Standard-CTA.
- `project.packageName`: projektspezifischer Paketname oder ein Projektbezeichner, aus dem er deterministisch abgeleitet wird.

`site.shortName` ist nur zwingend, wenn der sichtbare Markenname vom vollstaendigen Namen abweichen soll. `contact.phoneDisplay` kann aus `contact.phone` uebernommen werden, wenn keine bewusst formatierte Anzeige angegeben wird.

Navigation und Standard-CTA duerfen mit der bestehenden Blueprint-Struktur beginnen, muessen aber explizit bestaetigt werden. Der Initialisierer darf sie nicht stillschweigend aus vermuteten Seiten erzeugen.

### Optionale Initialisierungsdaten

Optionale Daten duerfen leer bleiben und werden nicht mit Fake-Werten gefuellt:

- `site.shortName`
- `site.url`
- `business.legalName`
- `business.tagline`
- `contact.phoneDisplay`
- `address.street`
- `address.postalCode`
- `address.city`
- `address.region`
- `address.country`
- projektspezifische Kurzbeschreibung fuer README oder Projektuebersicht

Adressdaten sollen nur gesetzt werden, wenn eine oeffentliche Adresse vollstaendig genug und freigegeben ist. `address.country` ist im Schema innerhalb eines vorhandenen Adressobjekts erforderlich; ohne Adresse wird das gesamte Adressobjekt weggelassen.

### Nicht Teil der technischen Initialisierung

Nicht automatisch erzeugt werden duerfen:

- echte Rechtstexte
- Datenschutzbewertung
- Registerangaben ohne bereitgestellte Daten
- Steuerangaben
- Leistungen
- Referenzen
- Testimonials
- Bilder
- Logos
- Farb- und Schriftbranding
- externe Dienste
- Analytics
- Cookie-Konfiguration
- Hosting-Angaben
- Zugangsdaten
- Geheimnisse

Diese Punkte gehoeren in spaetere Inhalts-, Design-, Rechts- oder Deployment-Schritte.

## Feldkatalog

| Feldschluessel | Bedeutung | Zielpfad | Typ | Status | Validierung | Beispiel-Format | Eingabe oder Ableitung | Oeffentlich | Auswirkungen | Bei fehlender Eingabe |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `site.name` | Vollstaendiger oeffentlicher Website- oder Unternehmensname | `src/config/site.ts` | string | erforderlich | nicht leer nach `trim()` | `Beispielbetrieb GmbH` | direkte Eingabe | ja | Layout-Titel, Header, Footer, Placeholder-Check | blockiert technische Initialisierung |
| `site.shortName` | kurzer sichtbarer Markenname | `src/config/site.ts` | string | optional | nicht leer, falls gesetzt | `Beispielbetrieb` | direkte Eingabe | ja | Header/Footer-Marke; faellt sonst auf `site.name` zurueck | weglassen, Fallback nutzen |
| `site.description` | globale Meta-Description und Kurzbeschreibung | `src/config/site.ts` | string | erforderlich | nicht leer nach `trim()` | `Website fuer lokale Dienstleistungen.` | direkte Eingabe | ja | Layout-Fallback, Footer-Fallback | blockiert technische Initialisierung |
| `site.locale` | Sprache/Region der Website | `src/config/site.ts` | string | erforderlich | plausibles Locale wie `de-DE` | `de-DE` | direkte Eingabe | ja | `<html lang>` | blockiert technische Initialisierung |
| `site.url` | oeffentliche absolute Website-URL | `src/config/site.ts` | string | optional | absolute URL | `https://example.com` | direkte Eingabe | ja | spaetere SEO-/Canonical-Nutzung | weglassen |
| `business.legalName` | rechtlicher Unternehmensname, wenn freigegeben | `src/config/site.ts` | string | optional | nicht leer, falls gesetzt | `Beispielbetrieb GmbH` | direkte Eingabe | ja | spaetere Rechts-/Footer-Nutzung | weglassen |
| `business.tagline` | kurze globale Positionierung | `src/config/site.ts` | string | optional | nicht leer, falls gesetzt | `Persoenlicher Service vor Ort` | direkte Eingabe | ja | Hero-Eyebrow, Footer-Beschreibung | Fallback auf `site.description` moeglich |
| `contact.email` | oeffentliche Kontakt-E-Mail | `src/config/site.ts` | string | erforderlich | gueltige E-Mail | `kontakt@example.de` | direkte Eingabe | ja | Footer- und Seitenkontakt, `mailto:`-Ableitung | blockiert technische Initialisierung |
| `contact.phone` | maschinenlesbare Telefonnummer | `src/config/site.ts` | string | erforderlich | Telefonnummernzeichen laut Schema | `+491234567890` | direkte Eingabe | ja | Footer-`tel:`-Ableitung | blockiert technische Initialisierung |
| `contact.phoneDisplay` | sichtbare Telefonnummer | `src/config/site.ts` | string | optional | nicht leer, falls gesetzt | `+49 1234 567890` | direkte Eingabe oder aus `contact.phone` uebernehmen | ja | Footer-Anzeige | aus `contact.phone` ableiten |
| `address.street` | oeffentliche Strasse | `src/config/site.ts` | string | optional | nicht leer, falls gesetzt | `Musterstrasse 1` | direkte Eingabe | ja | Footer-Adresse | weglassen |
| `address.postalCode` | oeffentliche Postleitzahl | `src/config/site.ts` | string | optional | nicht leer, falls gesetzt | `12345` | direkte Eingabe | ja | Footer-Adresse | weglassen |
| `address.city` | oeffentlicher Ort | `src/config/site.ts` | string | optional | nicht leer, falls gesetzt | `Beispielstadt` | direkte Eingabe | ja | Footer-Adresse | weglassen |
| `address.region` | Region/Bundesland | `src/config/site.ts` | string | optional | nicht leer, falls gesetzt | `NRW` | direkte Eingabe | ja | Footer-Adresse | weglassen |
| `address.country` | Land, wenn Adresse gesetzt ist | `src/config/site.ts` | string | optional auf Initialisierungsebene | erforderlich innerhalb `address` | `Deutschland` | direkte Eingabe | ja | Footer-Adresse | Adresse insgesamt weglassen oder Land erfragen |
| `navigation` | Hauptnavigation aus Label und Ziel | `src/config/site.ts` | array | erforderlich | nicht leer, Label/Ziel gueltig, Ziele bestaetigt | `[{ "label": "Kontakt", "href": "#kontakt" }]` | direkte Eingabe oder bestaetigte Blueprint-Struktur | ja | Header/Footer | blockiert ohne bestaetigte Eintraege |
| `defaultCta.label` | Standard-CTA-Text | `src/config/site.ts` | string | erforderlich | nicht leer nach `trim()` | `Anfrage stellen` | direkte Eingabe oder bestaetigter Standard | ja | Header und Startseite | blockiert ohne bestaetigten CTA |
| `defaultCta.href` | Standard-CTA-Ziel | `src/config/site.ts` | string | erforderlich | gueltiges Linkziel, semantisch passend | `#kontakt` | direkte Eingabe oder bestaetigter Standard | ja | Header und Startseite | blockiert ohne bestaetigtes Ziel |
| `project.packageName` | npm-Paketname | `package.json` | string | erforderlich | npm-Namenssyntax, Kleinbuchstaben, keine Leerzeichen | `beispielbetrieb-website` | direkte Eingabe | nein, aber repositorysichtbar | `package.json.name` | ableiten oder blockieren |

## Direkte und abgeleitete Werte

Direkt eingegeben werden alle fachlich relevanten Unternehmens-, Website-, Kontakt-, Navigations- und CTA-Werte. Abgeleitet werden nur deterministische und verlustarme Werte:

- `contact.phoneDisplay` kann aus `contact.phone` uebernommen werden, wenn keine Anzeigeform angegeben wird.
- `project.packageName` darf aus einem bereitgestellten Projektbezeichner normalisiert werden.
- Sichtbarer Markenname faellt in Header und Footer auf `site.name` zurueck, wenn `site.shortName` fehlt.
- Dokumenttitel entstehen im Layout aus Seitentitel und `site.name`.
- `mailto:` und `tel:` werden in Seiten beziehungsweise Komponenten abgeleitet.
- Das Copyright-Jahr wird technisch mit `new Date().getFullYear()` erzeugt.

Abgeleitete Werte sollen nicht redundant in mehreren Dateien gespeichert werden.

## Paketname

Der aktuelle Paketname ist `baumpflege-website` und damit Blueprint-bezogen. Fuer ein Kundenprojekt soll ein projektspezifischer Paketname gesetzt werden.

Regeln:

- nur Kleinbuchstaben
- gueltige npm-Namenssyntax
- keine Leerzeichen
- kein erfundener Scope und keine erfundene Organisation
- keine Aenderung anderer Paketfelder ohne Bedarf

Empfehlung: Der Paketname wird in der aktuellen Schema- und CLI-Version direkt eingegeben. Wenn kein Paketname vorliegt, blockiert die technische Initialisierung.

## Navigation

Navigationseintraege bestehen aus Label und Ziel. Die Reihenfolge ist sichtbar relevant. Der Markenlink zur Startseite wird nicht als Navigationseintrag benoetigt, weil Header und Footer bereits einen Markenlink beziehungsweise rechtliche Links separat behandeln.

Interne Hashziele muessen auf existierende IDs zeigen. Aktuell existieren auf der Startseite `leistungen` und `kontakt`. Interne Seitenpfade muessen auf existierende oder bewusst geplante Routen zeigen. Externe Ziele muessen ausdruecklich bereitgestellt werden.

Ein Initialisierer darf keine Navigation aus vermuteten Seiten erzeugen. Entfernte Startseitenabschnitte erfordern eine Anpassung der zugehoerigen Navigation. Doppelte Labels oder Ziele sollten gemeldet werden.

Die bestehende Blueprint-Navigation darf nur uebernommen werden, wenn sie explizit bestaetigt wurde und die Ziele weiterhin existieren.

## Standard-CTA

`defaultCta.label` und `defaultCta.href` muessen gemeinsam betrachtet werden. Das Ziel muss semantisch zur Aktion passen. Ein Kontakt-CTA darf nur auf einen vorhandenen Kontaktabschnitt oder eine vorhandene Kontaktseite zeigen.

Ein Initialisierer darf nicht automatisch einen `mailto:`-CTA waehlen, nur weil eine E-Mail-Adresse existiert. Der bestehende Blueprint-CTA darf nur uebernommen werden, wenn sein Ziel weiterhin existiert und fachlich bestaetigt wurde.

## Seitenbezogene Demo-Inhalte

Diese Inhalte in `src/pages/index.astro` bleiben nach technischer Initialisierung zunaechst Demo-Inhalte und muessen vor Veroeffentlichung redaktionell ersetzt werden:

- H1: `Zuverlaessige Unterstuetzung fuer Ihr naechstes Vorhaben`
- Hero-Einleitung
- Leistungsabschnitt mit Ueberschrift und Einleitung
- Card-Titel und Card-Texte
- Prozessabschnitt mit Ueberschrift, Text und drei Prozessschritten
- Abschluss-CTA-Ueberschrift und Beschreibung

Diese Inhalte duerfen nicht automatisch aus Unternehmensname, Tagline oder Kontaktdaten generiert werden. Sie sind aktuell nicht Teil des globalen Initialisierungsdatensatzes. Spaeter sind zusaetzliche Placeholder-Regeln fuer auffaellige Demo-Texte sinnvoll, sollten aber erst mit einem redaktionellen Inhaltsmodell oder konkreten Ersetzungsregeln eingefuehrt werden.

## Rechtsseiten

`/impressum` und `/datenschutz` bleiben nach technischer Initialisierung unfertige Platzhalterseiten. Die sichtbaren Warnhinweise bleiben bestehen. `noindex` bleibt aktiviert. Die Release-Check-Treffer `placeholder-imprint`, `placeholder-privacy`, `placeholder-imprint-noindex` und `placeholder-privacy-noindex` bleiben erwartete Blocker.

Ein technischer Initialisierer darf diese Punkte nicht automatisch loesen. Erst vollstaendige, gepruefte und freigegebene projektspezifische Inhalte erlauben die Entfernung der Hinweise und die Deaktivierung von `noindex`. Diese Entfernung benoetigt menschliche Freigabe.

## Dateien mit Schreibberechtigung

Ein zukuenftiger Initialisierer darf im normalen Initialisierungsvorgang nur eine kleine Allowlist veraendern:

- `src/config/site.ts`: erlaubt fuer Werte innerhalb der bestehenden `rawSiteConfig`; Schema-Import und validierter Export bleiben erhalten.
- `package.json`: erlaubt fuer `name`; andere Felder bleiben unveraendert, sofern kein separater Bedarf dokumentiert ist.
- `README.md`: erlaubt fuer Blueprint-Starterinhalt und projektspezifische Projektuebersicht; keine sensiblen Daten.

Normalerweise nicht veraendert werden duerfen:

- `src/schemas/site-config.ts`
- `src/components/**`
- `src/layouts/**`
- `src/styles/**`
- `scripts/check-placeholders.mjs`
- `AGENTS.md`
- `docs/implementation/**`

Ausnahmen benoetigen eine bewusste Architektur- oder Implementierungsiteration und gehoeren nicht zur normalen Projektinitialisierung.

## Aenderungsstrategie

Ein spaeterer Initialisierer soll:

1. Eingaben vollstaendig erfassen.
2. Eingaben validieren.
3. bestehenden Projektzustand pruefen.
4. geplante Aenderungen als Vorschau darstellen.
5. nur erlaubte Dateien aendern.
6. formatierte und syntaktisch gueltige Dateien schreiben.
7. Pruefungen ausfuehren.
8. Ergebnisbericht erzeugen.
9. bei Fehlern keine teilweise erfolgreiche Initialisierung behaupten.

Aenderungen sollten moeglichst atomar vorbereitet werden: Dateien zuerst im Speicher erzeugen, alle geplanten Inhalte validieren und erst danach schreiben. Bei Schreibfehlern muss klar gemeldet werden, welche Dateien bereits veraendert wurden.

## Wiederholbarkeit

Der zukuenftige Initialisierer soll kontrolliert wiederholbar sein, nicht nur einmalig. Das ist agentenfreundlicher und reduziert Risiko bei Korrekturen.

Er muss vorhandene Werte erkennen, kundenspezifische Daten nicht blind ueberschreiben, vor Ersetzungen eine explizite Bestaetigung verlangen, bei identischen Eingaben deterministisch arbeiten, Navigationseintraege nicht mehrfach anhaengen, keine Blueprint-Platzhalter erneut einfuehren und freigegebene Rechtsinhalte nicht veraendern.

## Spaetere CLI-Strategie

Aktueller Aufruf fuer die dateibasierte Initialisierung:`r`n`r`n```bash`r`nnpm run init:project -- --input ./project-input.json`r`n```

### Interaktiver Modus

Vorteile: leicht manuell zu bedienen, direkte Rueckfragen moeglich, gute Fuehrung durch Pflichtfelder.

Nachteile: schlechter automatisierbar, schwieriger reproduzierbar, aufwendiger zu testen, weniger geeignet fuer Agenten und CI.

### Konfigurationsdatei

Vorteile: deterministisch, ueberpruefbar, versionierbar sofern keine sensiblen Daten enthalten sind, agentenfreundlich, leichter testbar.

Nachteile: zusaetzliche Datei, weniger komfortabel fuer einmalige manuelle Nutzung, Umgang mit verbleibender Eingabedatei muss geklaert werden.

### CLI-Flags

Vorteile: gut automatisierbar, keine persistente Eingabedatei notwendig.

Nachteile: bei vielen Feldern unuebersichtlich, Escaping und strukturierte Navigation schwierig, Risiko sensibler Werte in Shell-Historien.

Empfehlung fuer die erste Implementierungsstufe: dateibasierte Initialisierung mit optionaler spaeterer interaktiver Hilfe. Site-Daten verwenden moeglichst das bestehende `siteConfigSchema`. Projektmetadaten wie `packageName` liegen ausserhalb des Site-Schemas. Ein kleines spaeteres Initialisierungsschema darf beide Bereiche zusammenfuehren, ohne das produktive Site-Schema um reine Initialisierungsfelder zu erweitern.

## Moegliche Eingabedatei

Diese Struktur ist nur ein technisches Beispiel und soll nicht als produktive Kundendatei angelegt werden:

```json
{
  "project": {
    "packageName": "kundenprojekt-website"
  },
  "siteConfig": {
    "site": {
      "name": "Oeffentlicher Projektname",
      "shortName": "Projektname",
      "description": "Kurze oeffentliche Beschreibung des Webauftritts.",
      "locale": "de-DE"
    },
    "business": {
      "legalName": "Freigegebener rechtlicher Name",
      "tagline": "Kurze freigegebene Tagline"
    },
    "contact": {
      "email": "web@example.org",
      "phone": "+491234567890",
      "phoneDisplay": "+49 1234 567890"
    },
    "navigation": [
      {
        "label": "Leistungen",
        "href": "#leistungen"
      },
      {
        "label": "Kontakt",
        "href": "#kontakt"
      }
    ],
    "defaultCta": {
      "label": "Anfrage stellen",
      "href": "#kontakt"
    }
  }
}
```

Eingabedateien duerfen keine Geheimnisse, Zugangsdaten, API-Schluessel, Passwoerter oder privaten internen Kontakte enthalten. Sie sollen nicht automatisch dauerhaft versioniert werden; Speicherung oder Loeschung muss explizit entschieden werden.

## Validierungsstufen

### 1. Eingabevalidierung

Prueft Datentypen, Pflichtfelder, E-Mail, Telefonnummer, Locale, URLs und Linkziele, Paketname, Navigation, exakt doppelte Navigationseintraege und grundlegende CTA-Form.

### 2. Repository-Validierung

Prueft, ob erwartete Dateien vorhanden sind, die Repository-Version bekannt ist, Zielstellen eindeutig sind, keine parallele bereits kundenspezifische Struktur vorliegt und keine unerwarteten Schemaabweichungen bestehen.

### 3. Ergebnisvalidierung

Mindestens ausfuehren:

```bash
npm run check
npm run build
npm run check:placeholders
```

Zusaetzlich dokumentiert ausfuehren:

```bash
npm run check:release
```

Nach rein technischer Initialisierung kann `check:release` weiterhin wegen unfertiger Rechtsseiten und redaktioneller Demo-Inhalte fehlschlagen. Das ist kein Fehler der technischen Initialisierung.

## Erfolgszustaende

### Technisch initialisiert

- globale Blueprint-Kontaktdaten ersetzt
- Projektmetadaten aktualisiert
- Check und Build erfolgreich
- bekannte globale Platzhalter entfernt
- Rechts- und redaktionelle Aufgaben duerfen noch offen sein

### Veroeffentlichungsbereit

- Release-Check erfolgreich
- Rechtsseiten freigegeben
- sichtbare Demo-Inhalte ersetzt
- erforderliche menschliche Pruefungen abgeschlossen
- Deployment-spezifische Konfiguration geprueft

## Initialisierungsbericht

Ein spaeterer Bericht soll mindestens enthalten:

- Zeitpunkt
- verwendeter Initialisierungsmodus
- veraenderte Dateien
- aktualisierte Feldpfade
- bewusst ausgelassene optionale Werte
- erfolgreich ausgefuehrte Pruefungen
- verbleibende Placeholder-Treffer
- blockierende Aufgaben
- nicht blockierende Folgeaufgaben
- Status: technisch initialisiert oder veroeffentlichungsbereit

Sensible Werte duerfen im Bericht nicht vollstaendig wiederholt werden.

## Agentenregeln

- Ein Agent verwendet ausschliesslich bereitgestellte oder ueberpruefbare Projektdaten.
- Fehlende Pflichtdaten fuehren zu einer klaren Blockade, nicht zu geratenen Ersatzwerten.
- Keine Fake-Daten eintragen, um Placeholder-Regeln zu bestehen.
- Das Site-Schema nicht um reine Initialisierungsfelder erweitern.
- Im normalen Initialisierungsvorgang nur erlaubte Dateien veraendern.
- Navigation und CTA muessen auf vorhandene oder bestaetigte Ziele verweisen.
- Rechtsseiten bleiben bis zur Freigabe als Platzhalter markiert.
- `noindex` bleibt bis zur Freigabe aktiv.
- Technische Initialisierung ist keine Veroeffentlichungsfreigabe.
- Aenderungen deterministisch dokumentieren.
- Kundenspezifische Werte nicht still ueberschreiben.
- Geheimnisse gehoeren nicht in Initialisierungsdaten oder oeffentliche Konfiguration.
- Schemaaenderungen erfordern eine eigene Architektur- und Implementierungsiteration.
## Implementiertes Eingabeschema

Das Eingabeschema fuer eine spaetere dateibasierte Projektinitialisierung liegt in `src/schemas/project-initialization.ts`. Es ist eine reine Schema-Definition und liest oder schreibt beim Import keine Dateien.

Die Struktur trennt Initialisierungsmetadaten vom produktiven Website-Modell:

```ts
{
  project: {
    packageName: "musterbetrieb-website",
  },
  siteConfig: {
    // vollstaendige globale Website-Konfiguration
  },
}
```

`siteConfig` wird direkt mit dem bestehenden `siteConfigSchema` aus `src/schemas/site-config.ts` validiert. Dadurch werden Regeln fuer Site-Metadaten, Locale, URL, Business-Daten, Kontakt, Adresse, Navigation und Standard-CTA nicht dupliziert. Projektmetadaten wie `project.packageName` bleiben ausserhalb des produktiven Site-Schemas.

Oeffentliche Exporte:

- `projectMetadataSchema`
- `projectInitializationSchema`
- `ProjectMetadata`
- `ProjectInitializationInput`

Die TypeScript-Typen werden aus Zod abgeleitet und nicht manuell dupliziert.

## Paketnamensregeln

`project.packageName` ist der einzige aktuell modellierte Projektmetadatenwert. Ein separates Feld fuer einen menschlich lesbaren Projektnamen wird nicht eingefuehrt, weil `siteConfig.site.name` diesen Zweck im aktuellen Blueprint ausreichend erfuellt.

Der Paketname wird nur per `.trim()` normalisiert. Es werden keine Slugs erzeugt, keine Umlaute ersetzt, keine Sonderzeichen entfernt und keine Grossbuchstaben automatisch umgewandelt. Der bereitgestellte Wert muss bewusst gueltig sein.

Gueltige Paketnamen muessen:

- ungescopt sein,
- nach dem Trimmen nicht leer sein,
- nur Kleinbuchstaben, Ziffern und einfache Bindestriche enthalten,
- nicht mit einem Bindestrich beginnen oder enden,
- keine aufeinanderfolgenden Bindestriche enthalten,
- hoechstens 214 Zeichen lang sein,
- bekannte Blueprint- oder Demo-Paketnamen wie `baumpflege-website` und `website-blueprint` ersetzen.

Gueltige Strukturbeispiele sind `musterbetrieb-website`, `mueller-gartenbau` und `projekt-2026`. Ungueltig sind beispielsweise `Musterbetrieb Website`, `muster betrieb`, `-musterbetrieb`, `musterbetrieb-`, `@muster/website`, `baumpflege-website` und `website-blueprint`.

## Ausgeschlossene Blueprint-Werte

Das Initialisierungsschema akzeptiert bestimmte bekannte Blueprint-Demowerte nicht als Kundeneingabe, obwohl sie teilweise fuer das produktive Site-Schema technisch gueltig waeren.

Aktuell ausgeschlossen sind:

- der globale Demo-Site-Name des Blueprints,
- die Blueprint-E-Mail-Adresse `kontakt@example.com`,
- die Demo-Telefonnummer in dekorierter und normalisierter Form,
- bekannte Demo-Paketnamen.

Diese Pruefung ist bewusst klein und dupliziert wenige kritische Werte aus dem Placeholder-Check. Eine gemeinsame Regelbibliothek wird noch nicht eingefuehrt, weil das Node-Pruefscript und das TypeScript-/Zod-Schema unterschiedliche Laufzeitkontexte haben. Wenn neue kritische Platzhalterarten entstehen, muessen sie sowohl im Release-Check als auch im Initialisierungsschema bewertet und dokumentiert werden.

## Navigation in der Eingabevalidierung

Navigationseintraege bleiben strukturierte Daten aus `siteConfig.navigation` mit `label` und `href`. Das Initialisierungsschema verbietet exakt doppelte Eintraege mit identischem Label und identischem Ziel.

Doppelte Labels oder doppelte Ziele werden nicht pauschal verboten, weil sie in einzelnen Projekten bewusst sinnvoll sein koennen. Ob interne Hashziele tatsaechlich im HTML existieren, gehoert nicht zur Eingabevalidierung, sondern zur spaeteren Repository- beziehungsweise Ergebnisvalidierung.

## Bedeutung erfolgreicher Eingabevalidierung

Eine erfolgreiche Validierung mit `projectInitializationSchema` bedeutet nur, dass die technische Eingabeform gueltig ist und bekannte globale Blueprint-Demowerte nicht als Kundendaten uebernommen werden.

Sie bestaetigt nicht:

- redaktionelle Vollstaendigkeit,
- rechtliche Vollstaendigkeit,
- Datenschutzkonformitaet,
- Existenz interner Zielanker oder Seitenrouten,
- Qualitaet von SEO-Inhalten,
- Veroeffentlichungsbereitschaft.

Nach der Eingabevalidierung bleiben Repository-Validierung, Build, Placeholder-Pruefung und menschliche Freigabe erforderlich. Rechtsseiten bleiben bis zu geprueften projektspezifischen Inhalten Platzhalter und `noindex` bleibt aktiv.

## Implementierter dateibasierter Initialisierer

Der dateibasierte Initialisierer liegt in `scripts/init-project.mjs` und wird ueber folgendes npm-Script aufgerufen:

```bash
npm run init:project -- --input ./project-input.json
```

Der Standardmodus ist immer eine Vorschau. Ohne `--write` werden keine Dateien veraendert. Ein schreibender Lauf muss explizit angefordert werden:

```bash
npm run init:project -- --input ./project-input.json --write
```

Unterstuetzte Argumente:

- `--input <path>`: Pflicht fuer Vorschau und Schreibmodus; relativ zum aktuellen Arbeitsverzeichnis oder absolut.
- `--write`: aktiviert Schreiboperationen.
- `--force`: nur zusammen mit `--write`; erlaubt bewusstes Ueberschreiben bereits abweichend individualisierter Zielwerte.
- `--skip-validation`: nur zusammen mit `--write`; ueberspringt ausschliesslich die nachgelagerten Projektbefehle nach dem Schreiben.
- `--help`: zeigt Hilfe und Beispiele.

`--skip-validation` ueberspringt niemals JSON-Parsing, Zod-Eingabevalidierung, Repository-Vorpruefung, Zielpfadpruefung oder Dateierzeugung. Der Name bedeutet nur: nach dem Schreiben keine Projektbefehle ausfuehren.

## Erlaubte Zielpfade der ersten CLI-Version

Die erste Version darf ausschliesslich schreiben:

- `src/config/site.ts`
- `package.json`

`README.md` bleibt im Konzept als spaeter erlaubbare Datei beschrieben, wird von der aktuellen CLI aber noch nicht veraendert. Nicht veraendert werden insbesondere `package-lock.json`, Rechtsseiten, Startseite, Komponenten, Layouts, Styles, Schemas, Dokumentation, `AGENTS.md` und Placeholder-Regeln.

## Eingabe- und Repository-Validierung

Die JSON-Eingabe muss vollstaendig `projectInitializationSchema` entsprechen. Schemafehler werden mit Feldpfad und Meldung ausgegeben.

Vor Vorschau und Schreiben prueft der Initialisierer die erwarteten Dateien, die grobe Struktur von `src/config/site.ts`, die Syntax von `package.json`, den lesbaren aktuellen Paketnamen und die erwarteten Kernscripts. Die Vorpruefung ist bewusst nicht als fragile Vollkopie des Repositorys umgesetzt.

## Vorschau, Ueberschreibschutz und Idempotenz

Die Vorschau zeigt geplante Zielpfade und eine kompakte Feldzusammenfassung. Sie gibt keine vollstaendige generierte Datei aus und veraendert keine Datei.

Ohne `--force` schreibt der Initialisierer nur, wenn die jeweilige Zieldatei noch als Blueprint-Ausgangszustand erkannt wird oder bereits exakt dem generierten Zielinhalt entspricht. Bereits abweichend individualisierte `src/config/site.ts` oder `package.json` blockieren einen Schreibvorgang ohne `--force`.

Ein erneuter Lauf mit identischen Eingaben ist idempotent: Es wird nichts neu geschrieben und der Status lautet sinngemaess `Bereits im Zielzustand`.

## Folgepruefungen und Ergebnisstatus

Nach einem erfolgreichen Schreibvorgang laufen standardmaessig:

```bash
npm run check
npm run build
npm run check:placeholders
```

`npm run check:release` wird nicht automatisch ausgefuehrt, bleibt aber vor einer Veroeffentlichung verpflichtend. Ein erfolgreicher Initialisierungslauf behauptet niemals Veroeffentlichungsbereitschaft.

Moegliche Statuswerte sind `Vorschau erfolgreich`, `Technisch initialisiert`, `Bereits im Zielzustand`, `Blockiert` und `Dateien geschrieben, Validierung fehlgeschlagen`.

## Umgang mit `package-lock.json`

Der Initialisierer veraendert `package-lock.json` nicht direkt. Der aktuelle Lockfile enthaelt den Root-Paketnamen, daher muss er nach einem echten Paketnamenwechsel separat synchronisiert werden, zum Beispiel in einer eigenen Folgeaufgabe oder durch einen bewusst ausgefuehrten npm-Lockfile-Abgleich. Die aktuelle CLI meldet diese Aufgabe im Ergebnisbericht.

## Verbleibende Aufgaben nach technischer Initialisierung

Rechtsseiten bleiben Blueprint-Platzhalter mit `noindex`, bis freigegebene projektspezifische Rechtstexte vorliegen. Startseiten-Demoinhalte bleiben redaktionell zu pruefen und zu ersetzen. Der Release-Check bleibt vor einer Veroeffentlichung verpflichtend.

## Praktische Nutzung mit Beispiel-Eingabe

### 1. Voraussetzungen

- Node erfuellt die in `package.json` dokumentierte Version, aktuell `>=22.12.0`.
- Abhaengigkeiten wurden mit `npm install` installiert.
- Das Repository besitzt die erwartete Blueprint-Struktur.
- Oeffentliche Projektdaten liegen geprueft vor.
- Die Eingabe enthaelt keine Geheimnisse, Tokens, Passwoerter, privaten Kontakte oder internen Kundennotizen.

### 2. Beispieldatei kopieren

Die versionierte Vorlage liegt im Repository-Stamm:

```text
project-input.example.json
```

Fuer ein konkretes Projekt soll eine eigene Arbeitskopie erstellt werden, zum Beispiel:

```bash
cp project-input.example.json project-input.json
```

Unter Windows kann die Datei auch manuell kopiert werden. `project-input.json` ist standardmaessig in `.gitignore` eingetragen.

### 3. Eingabedaten ersetzen

Alle Beispielwerte muessen bewusst durch echte, freigegebene oeffentliche Projektdaten ersetzt werden. Die Beispieldatei darf nicht direkt als echte Kundeneingabe verwendet werden.

Die Telefonnummer in der Vorlage ist nur ein syntaktisches Beispiel und muss in einem echten Projekt durch eine tatsaechlich freigegebene oeffentliche Telefonnummer ersetzt werden.

Die Vorlage enthaelt bewusst keine Adresse, weil `address` optional ist. So bleibt sichtbar, dass optionale Daten nicht mit Fake-Werten gefuellt werden muessen.

Optionale Felder duerfen vollstaendig weggelassen werden:

- `site.shortName`
- `site.url`
- `business.legalName`
- `business.tagline`
- `contact.phoneDisplay`
- `address`

Leere Strings sind kein Ersatz fuer fehlende Werte. Ein optionales Feld soll nur enthalten sein, wenn ein tatsaechlicher freigegebener Wert vorliegt.

### 4. Vorschau ausfuehren

Der erste technische Schritt ist immer die Vorschau:

```bash
npm run init:project -- --input ./project-input.json
```

Ohne `--write` darf der Initialisierer keine Datei veraendern.

### 5. Vorschau pruefen

Vor einem Schreibvorgang sind mindestens zu pruefen:

- Paketname,
- Website-Name,
- Beschreibung,
- E-Mail,
- Telefonnummer,
- Navigation,
- Standard-CTA,
- geplante Zieldateien,
- moegliche Ueberschreibblockaden.

### 6. Schreibmodus ausfuehren

Erst nach gepruefter Vorschau darf geschrieben werden:

```bash
npm run init:project -- --input ./project-input.json --write
```

Der Schreibmodus veraendert aktuell ausschliesslich `src/config/site.ts` und `package.json`.

### 7. Folgeergebnisse pruefen

Nach einem Schreibvorgang pruefen:

- `src/config/site.ts`,
- `package.json`,
- Ausgabe von `npm run check`,
- Ausgabe von `npm run build`,
- Ausgabe von `npm run check:placeholders`,
- verbleibende Placeholder-Treffer,
- Lockfile-Status.

### 8. Weitere manuelle Arbeiten

Nach technischer Initialisierung bleiben mindestens:

- `package-lock.json` synchronisieren,
- Startseiten-Demoinhalte redaktionell ersetzen,
- Rechtstexte einarbeiten und menschlich pruefen lassen,
- `noindex` auf Rechtsseiten erst nach Freigabe entfernen,
- `npm run check:release` vor Veroeffentlichung erfolgreich ausfuehren.

## Versionskontrolle fuer Eingabedateien

`project-input.example.json` wird versioniert. Eine konkrete lokale Arbeitsdatei `project-input.json` wird standardmaessig ignoriert.

Grund:

- Die Eingabe enthaelt zwar nur oeffentliche Website- und Projektmetadaten.
- Sie ist dennoch ein projektspezifisches Arbeitsartefakt.
- Nach erfolgreicher Initialisierung sind `src/config/site.ts` und `package.json` die relevanten Repository-Quellen der Wahrheit.
- Eine zweite dauerhaft gepflegte Datenquelle soll vermieden werden.

Ein abgeleitetes Projekt darf bewusst entscheiden, die konkrete Eingabedatei zu versionieren. Dann muss der `.gitignore`-Eintrag ausdruecklich angepasst werden. Unabhaengig davon duerfen Eingabedateien niemals Geheimnisse enthalten.

## Quelle der Wahrheit

Vor der Initialisierung ist `project-input.json` die Eingabequelle fuer den einmaligen oder kontrolliert wiederholten Vorgang.

Nach erfolgreicher Initialisierung sind `src/config/site.ts` und `package.json` die relevanten Repository-Quellen der Wahrheit. Die lokale Eingabedatei darf behalten, archiviert oder geloescht werden. Der Initialisierer fuehrt keine bidirektionale Synchronisierung durch.

## CLI-Flags

Ohne Zusatzflag laeuft der Initialisierer im Vorschaumodus und veraendert keine Datei.

`--write` erlaubt Aenderungen an `src/config/site.ts` und `package.json`.

`--force` darf nur zusammen mit `--write` genutzt werden. Es ist fuer Faelle gedacht, in denen ein Projekt bereits individualisiert ist, die bestehenden Abweichungen geprueft wurden und eine Ueberschreibung ausdruecklich beabsichtigt ist. Es ist kein Standardweg.

`--skip-validation` darf nur zusammen mit `--write` genutzt werden. Es ueberspringt ausschliesslich die technischen Folgekommandos nach dem Schreiben. Es ueberspringt nicht JSON-Parsing, Schema-Validierung, Repository-Pruefung, Pfadschutz oder Ueberschreibschutz. Diese Option ist eine Ausnahme fuer besondere Situationen und nicht der normale Ablauf.

## Paket-Lockfile synchronisieren

Der Initialisierer aendert `package.json.name`, aber nicht `package-lock.json`. Der aktuelle Lockfile enthaelt den Root-Paketnamen an `name` und `packages[""].name`.

In einer temporaeren Repository-Kopie wurde geprueft, dass nach einem Initialisierungslauf folgender Befehl den Lockfile-Paketnamen synchronisiert:

```bash
npm install --package-lock-only --ignore-scripts
```

Beobachteter Effekt im Test: Der Root-Name und `packages[""].name` wurden auf den neuen Paketnamen gesetzt; Dependency-Versionen blieben unveraendert. Dieser Befehl soll nach einem echten Paketnamenwechsel bewusst ausgefuehrt und per Diff geprueft werden.

## Typische Fehler

### Schemafehler

Beispiel:

```text
siteConfig.contact.email: Contact email must replace the Blueprint demo email address.
```

Bedeutung: Die Eingabedatei enthaelt noch einen bekannten Blueprint-Wert. Der Wert muss durch echte freigegebene Projektdaten ersetzt werden.

### Bereits individualisiertes Projekt

Bedeutung: Das Repository enthaelt andere kundenspezifische Werte. Vorgehen: Vorschau pruefen, bestehende Werte untersuchen, Eingabe korrigieren oder nur bei bewusst gewuenschter Ueberschreibung `--force` verwenden.

### Nachgelagerte Pruefung fehlgeschlagen

Bedeutung: Dateien koennen bereits geschrieben worden sein, aber `check`, `build` oder `check:placeholders` ist fehlgeschlagen. Vorgehen: Statusausgabe lesen, Git-Diff pruefen, Fehler beheben und Pruefungen erneut ausfuehren.

### Release-Check schlaegt weiterhin fehl

Nach rein technischer Initialisierung ist ein fehlschlagender Release-Check wegen Rechtsseiten und moeglicher Demo-Inhalte erwartbar. Das ist kein Beweis, dass der Initialisierer fehlerhaft ist.

## Aktualisierung 043: aktueller Eingabevertrag

Seit `docs/implementation/043-blueprint-config-init-foundation.md` ist die Initialisierung an die generalisierte, streng validierte Site-Config gebunden.

### Geaenderte Pflichtbestandteile

`siteConfig.site.url` ist jetzt erforderlich, weil Astro, Canonicals, robots.txt, Sitemap und absolute OG-URLs dieselbe Base URL benoetigen.

`siteConfig.seo` ist jetzt erforderlich und enthaelt:

- `defaultTitle`
- `titleTemplate` mit `%s`
- `defaultDescription`
- `defaultOgImage`
- `themeColor`
- `robotsDefault`
- `ogLocale`
- `manifest.display`
- `manifest.backgroundColor`
- `manifest.icons`

Alte Eingaben ohne diesen SEO-Block werden vom Schema abgelehnt und duerfen nicht still migriert werden.

### Kontakt und Business

`siteConfig.contact` muss mindestens `email` oder `phone` enthalten. Eine Telefonnummer ist kein universeller Pflichtwert mehr. `phoneDisplay` darf nur gesetzt werden, wenn auch `phone` gesetzt ist.

`siteConfig.business` ist optional. `LocalBusiness` Structured Data wird nur ausgegeben, wenn `business.profile.structuredData.enabled` gesetzt ist. Der Structured-Data-Typ, `areaServed` und `logoPath` sind damit explizite Projektdaten und keine Blueprint-Annahme.

### Header, Footer und Features

`siteConfig.header`, `siteConfig.footer` und `siteConfig.features` sind Teil des laufenden Site-Config-Modells. Sie gehoeren nicht zu Blueprint-Metadaten.

- `header.contactLink` steuert optional, ob der Header einen Telefon- oder E-Mail-Kontaktlink zeigt.
- `header.showNavigation` und `header.showDefaultCta` steuern die globalen Header-Elemente.
- `footer.legalLinks`, `footer.navigationLabel` und `footer.contactLabel` steuern wiederkehrende Footer-Links und Labels.
- `features.motion` steuert die bereits vorhandene Motion-Mechanik.

### Blueprint-Metadaten

Interne Blueprint-Werte liegen in `src/config/blueprint-metadata.ts`. Dazu gehoeren bekannte Demo-Marker, Paketnamen, erwartete Template-Dateien und erlaubte Schreibziele. Diese Datei ist keine kundenseitige Projektkonfiguration und soll bei normalen Initialisierungsvorgaengen nicht bearbeitet werden.

### Beispielvorlage

`project-input.example.json` wurde auf das aktuelle Schema aktualisiert. Sie bleibt eine technische Vorlage. Beispielwerte muessen fuer echte Projekte ersetzt werden; insbesondere duerfen keine Werte verwendet werden, nur um Placeholder- oder Release-Checks formal zu bestehen.
