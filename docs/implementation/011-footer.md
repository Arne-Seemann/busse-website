# 011: Footer

## Ziel

Dieser Schritt implementiert einen kleinen, semantisch korrekten und responsiven Blueprint-Footer. Der Footer vervollstaendigt den globalen Seitenrahmen zusammen mit dem bestehenden Header.

## Ausgangslage

Die globale Konfiguration enthaelt bereits Website-Name, Kurzname, Beschreibung, Tagline, Kontaktinformationen, optionale Adresse, Hauptnavigation und Standard-CTA. Header und Startseite nutzen Teile dieser Daten bereits. Ein Footer als globaler Verbraucher fuer Kontakt- und Rahmendaten fehlte noch.

## Betroffene Dateien

- `src/components/layout/Footer.astro`
- `src/layouts/Layout.astro`
- `docs/00-project-overview.md`
- `docs/01-architecture.md`
- `docs/02-project-structure.md`
- `docs/04-component-guidelines.md`
- `docs/05-content-model.md`
- `docs/implementation/011-footer.md`

## Einordnung als Layout-Komponente

`Footer.astro` liegt in `src/components/layout/`, weil er einen wiederkehrenden globalen Seitenbereich darstellt. Die Komponente hat keine Props und bezieht alle benoetigten globalen Daten aus der validierten Konfiguration.

## Datenquellen

Genutzt werden `siteConfig.site.shortName`, `siteConfig.site.name`, `siteConfig.site.description`, `siteConfig.business.tagline`, `siteConfig.contact.email`, `siteConfig.contact.phone`, `siteConfig.contact.phoneDisplay`, `siteConfig.address` und `siteConfig.navigation`.

## Semantische Struktur

Der Footer verwendet ein natives `<footer>`. Der innere Breiten- und Padding-Wrapper ist die bestehende `Container`-Komponente. Die Footer-Navigation ist ein natives `<nav aria-label="Footer-Navigation">` mit ungeordneter Liste. Rechtliche Links werden in einer separaten Navigation mit eigenem Label ausgegeben.

## Markenbereich

Der sichtbare Markenname stammt aus `siteConfig.site.shortName ?? siteConfig.site.name` und verlinkt auf `/`. Als Beschreibung wird bevorzugt `siteConfig.business.tagline` genutzt, andernfalls `siteConfig.site.description`. Es gibt kein Bildlogo und keine separate Brand-Komponente.

## Navigation

Die Footer-Navigation rendert `siteConfig.navigation` in der dort definierten Reihenfolge. Es werden normale Links verwendet und keine zusaetzlichen Hauptnavigationspunkte hart codiert.

## Kontaktlinks

Die E-Mail wird als `mailto:`-Link aus `siteConfig.contact.email` erzeugt. Die Telefonnummer wird als sichtbarer Text aus `siteConfig.contact.phoneDisplay ?? siteConfig.contact.phone` ausgegeben und als `tel:`-Link aus `siteConfig.contact.phone` abgeleitet.

## Telefonnummernnormalisierung

Die Normalisierung bleibt lokal im Footer, weil es aktuell keinen zweiten Verbraucher gibt. Sie entfernt Leerzeichen, Klammern, Bindestriche und Schraegstriche. Ein fuehrendes `+` bleibt erhalten; weitere Nicht-Ziffern werden entfernt. Es wird keine komplexe internationale Telefonnummernlogik eingefuehrt.

## Optionale Adresse

`<address>` wird nur gerendert, wenn `siteConfig.address` vorhanden ist. Teilweise optionale Felder werden einzeln ausgegeben, damit keine leeren Zeilen entstehen. Die aktuelle Blueprint-Konfiguration enthaelt keine Adresse, daher erscheint im Build kein leerer Adressblock.

## Rechtliche Platzhalterlinks

Der Footer enthaelt vorlaeufige Links zu `/impressum` und `/datenschutz`. Diese Links gehoeren zum strukturellen Blueprint-Rahmen. Die Zielseiten existieren aktuell moeglicherweise noch nicht; vor der Veroeffentlichung eines Kundenprojekts muessen echte Rechtstexte und Seiten ergaenzt werden. Das Blueprint ist dadurch nicht rechtlich vollstaendig.

## Copyright-Jahr

Das Jahr wird mit `new Date().getFullYear()` erzeugt und nicht fest verdrahtet. Der Copyright-Text nutzt den konfigurierten Marken- beziehungsweise Website-Namen.

## Responsive Strategie

Auf kleinen Viewports stehen Markenbereich, Navigation und Kontakt untereinander. Auf groesseren Viewports werden diese Bereiche in drei Grid-Spalten angeordnet. Die untere Zeile ordnet rechtliche Links und Copyright ab `48rem` nebeneinander an. Links koennen umbrechen und erhalten keine festen Breiten.

## Verwendete Tokens

Genutzt werden bestehende Tokens fuer Oberflaeche, Text, Heading-Farbe, Text-Muted, Border, Primaerfarbe, Typografie, Abstaende und Uebergaenge. Es wurden keine neuen Tokens und keine konkreten Farbwerte eingefuehrt.

## Integration in das Layout

`Layout.astro` importiert `Footer.astro` und rendert ihn nach dem Seitenslot. Das Layout erzeugt weiterhin kein eigenes `<main>`. Locale, Titel, Description und Header bleiben erhalten.

## Barrierefreiheit

Der Footer nutzt natives semantisches HTML. Navigationslinks werden als Listen ausgegeben. Kontaktwerte sind native `mailto:`- und `tel:`-Links. Die Adresse wird nur bei vorhandenen Daten als `<address>` ausgegeben. Gruppenbezeichnungen sind neutrale `<p>`-Elemente, weil sie keine feste Seitenueberschriftenhierarchie erzwingen sollen. Fokusindikatoren bleiben sichtbar und es werden keine unnoetigen ARIA-Attribute ergaenzt.

## Agentenfaehigkeit

Marke, Beschreibung, Navigation, Kontakt und optionale Adresse stammen aus stabilen Konfigurationspfaden. Ein spaeterer Agent muss Kontaktinformationen zentral in `siteConfig` aendern und darf sie nicht direkt im Footer-Markup duplizieren. Rechtliche Links sind Blueprint-Platzhalter und muessen vor Veroeffentlichung geprueft werden. Das automatisch erzeugte Jahr darf nicht durch einen festen Wert ersetzt werden. Schemaaenderungen bleiben von Darstellungsanpassungen getrennt.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.
- Der erzeugte HTML-Output wurde auf Header, Footer, Main, H1, Hauptnavigation, Footer-Navigation, Markenname, `mailto:`, normalisierten `tel:`-Link, fehlenden leeren Adressblock, rechtliche Links, aktuelles Jahr, stabile IDs, Locale und fehlende `undefined`-Strings geprueft.

## Offene Punkte

- Echte Impressums- und Datenschutzseiten fehlen.
- Das Blueprint ist nicht rechtlich vollstaendig.
- Es gibt kein Logo- beziehungsweise Brand-Konzept.
- Es gibt noch kein strukturiertes Seitenmetadaten-Modell.

## Naechster Schritt

Als naechster Schritt sollten einfache Platzhalterseiten fuer Impressum und Datenschutz angelegt werden. Der Footer verlinkt diese Ziele bereits, aber die Seiten existieren noch nicht.