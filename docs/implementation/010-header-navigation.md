# 010: Header mit statischer Navigation

## Ziel

Dieser Schritt implementiert einen einfachen, semantisch korrekten und responsiven Blueprint-Header. Der Header nutzt die bereits validierte globale Konfiguration fuer Marke, Hauptnavigation und Standard-CTA.

## Ausgangslage

Die globale Konfiguration enthielt bereits `site.shortName`, `site.name`, `navigation` und `defaultCta`. Diese Daten wurden bisher im Layout noch nicht sichtbar verwendet. `Layout.astro` stellte Titel, Description und Locale bereit, renderte aber keinen wiederkehrenden Seitenkopf.

## Betroffene Dateien

- `src/components/layout/Header.astro`
- `src/layouts/Layout.astro`
- `docs/01-architecture.md`
- `docs/02-project-structure.md`
- `docs/04-component-guidelines.md`
- `docs/implementation/010-header-navigation.md`

## Einordnung als Layout-Komponente

`Header.astro` liegt in `src/components/layout/`, weil er einen wiederkehrenden Seitenbereich organisiert. Er ist kein generisches UI-Primitive und bekommt keine frei uebergebene Navigation oder Marken-Props.

## Datenquelle

Der Header importiert `siteConfig` aus `src/config/site.ts`. Der sichtbare Markenname stammt aus `siteConfig.site.shortName ?? siteConfig.site.name`. Die Navigation wird vollstaendig aus `siteConfig.navigation` erzeugt. Der primaere CTA stammt aus `siteConfig.defaultCta`.

## Semantische Struktur

Der Header verwendet ein natives `<header>`. Der innere Breiten- und Padding-Wrapper ist die bestehende `Container`-Komponente. Der Markenname ist ein nativer Link zur Startseite. Die Hauptnavigation verwendet `<nav aria-label="Hauptnavigation">` mit einer ungeordneten Liste. Navigationseintraege sind normale Links, keine Buttons.

## Responsive Strategie

Die innere Headerstruktur nutzt Flexbox mit `flex-wrap`. Auf kleinen Viewports bleiben Marke, Navigation und CTA sichtbar und duerfen umbrechen. Die Navigation wird nicht ausgeblendet. Ab `48rem` wird die horizontale Anordnung optimiert, ohne JavaScript, Hamburger-Menue oder versteckte Navigation.

## Markenlink

Der Markenlink fuehrt nach `/` und nutzt den Kurz- beziehungsweise Website-Namen aus der Konfiguration. Es wird kein Logo-Platzhalter und keine eigene Brand-Komponente eingefuehrt.

## Navigation

Die Reihenfolge der sichtbaren Navigationslinks entspricht der Reihenfolge in `siteConfig.navigation`. Es wird kein aktiver Zustand und keine zusaetzliche Navigationsabstraktion implementiert.

## Standard-CTA

Der Standard-CTA wird mit `ButtonLink` gerendert, weil er zu einem Ziel navigiert. Der Text und das Ziel stammen aus `siteConfig.defaultCta`.

## Verwendete Tokens

Genutzt werden bestehende Tokens fuer Hintergrund, Text, Heading-Farbe, Border, Primaerfarbe, Typografie, Abstaende und Uebergaenge. Es wurden keine neuen Design-Tokens und keine konkreten Farbwerte eingefuehrt.

## Integration in das Layout

`Layout.astro` importiert `Header.astro` und rendert ihn innerhalb von `<body>` vor dem Seitenslot. Das Layout erzeugt weiterhin kein eigenes `<main>`; diese Verantwortung bleibt bei der jeweiligen Seite. Die bestehende Titel-, Description- und Locale-Logik bleibt erhalten.

## Barrierefreiheit

Der Header nutzt natives semantisches HTML. Die Hauptnavigation besitzt ein verstaendliches Label und eine native Listenstruktur. Der CTA bleibt ein Link, da er navigiert. Es gibt kein funktionsloses Hamburger-Menue. Fokusindikatoren werden nicht entfernt. Es wird kein unnoetiges ARIA-Markup ergaenzt.

## Agentenfaehigkeit

Navigation und CTA sind strukturierte Daten aus der validierten Konfiguration. Ein spaeterer Agent kann Text, Ziele und Reihenfolge zentral in `siteConfig` aendern. Der Agent darf keine freien Navigationslinks direkt im Header-Markup ergaenzen und Links nicht allein aus optischen Gruenden in Buttons umwandeln. Schemaaenderungen bleiben von der Darstellung getrennt und gelten als potenziell brechend.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.
- Der erzeugte HTML-Output wurde auf genau ein `<header>`, genau ein `<main>`, genau eine `h1`, genau eine Hauptnavigation, konfigurierte Navigationseintraege, Markenlink, Standard-CTA, die IDs `leistungen` und `kontakt`, konfigurierte Locale, fehlende `undefined`-Strings und fehlende Menuebuttons geprueft.

## Offene Punkte

- Es gibt noch keinen Footer.
- Es gibt noch kein Logo- beziehungsweise Brand-Konzept.
- Es gibt keine aktive Linkerkennung.
- Die Navigation ist bewusst statisch und ohne Mobile-Dialog umgesetzt.

## Naechster Schritt

Als naechster Schritt sollte ein Footer auf Basis der globalen Konfiguration umgesetzt werden. Die Kontakt- und Unternehmensdaten sind bereits zentral modelliert und koennen dort sinnvoll sichtbar verwendet werden.

