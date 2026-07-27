# 023 - Leistungsseite

## 1. Ziel

Diese Iteration erstellt die Route `/leistungen` als technisch und gestalterisch vollstaendige erste Leistungsseite fuer Baumpflege Busse GmbH. Die Seite soll mit vorlaeufigen, aber sachlichen Texten praesentierbar sein und spaeter ohne strukturellen Umbau mit finalen Texten und echten Bildern befuellt werden koennen.

## 2. Ausgangslage

Vor der Umsetzung existierte eine echte Startseite, aber noch keine Leistungsunterseite. Die Navigation verwies fuer Leistungen auf den Startseitenanker `/#leistungen`. Fuer die neue Seite waren `Hero`, `FeatureGrid`, `ImageText`, UI-Primitives, zentrale Tokens und lokale Bildordner bereits vorhanden.

## 3. Bekannte Inhaltsgrundlage

Verwendet wurden ausschliesslich bekannte Leistungsthemen: Baumpflege und Baumfaellungen, Kronenpflege und Pflegearbeiten, Baumkontrolle und Beratung, Bodenarbeiten und Standortverbesserung, Gehoelz- und Landschaftspflege, Hecken- und Strauchschnitt, Forstarbeiten, Naturschutz und oekologische Baubegleitung, Motorsaegenkurse, Brennholz, Hackschnitzel, Zaunbau, Sturmschadenbeseitigung und 24-Stunden-Notdienst bei Sturmschaeden.

## 4. Seitenstruktur

Die Seite besteht aus:

1. Seiten-Hero
2. kompakter Leistungsnavigation
3. Baumpflege und Kronenarbeiten
4. Baumfaellungen
5. Baumkontrolle und Beratung
6. Gehoelz- und Landschaftspflege
7. Forst-, Boden- und Spezialarbeiten
8. Naturschutz und oekologische Baubegleitung
9. Brennholz, Hackschnitzel und Zaunbau
10. Motorsaegenkurse
11. Sturmschadenservice
12. Kontaktabschluss

## 5. Hero

Der Hero nutzt die vorhandene `Hero`-Section mit `h1`, lokaler Bilddatei `/images/services/services-hero-placeholder.svg`, primarer Aktion `Anfrage stellen` zu `#kontakt` und zweiter Aktion `Leistungen im Ueberblick` zu `#leistungsuebersicht`.

## 6. Leistungsnavigation

Der Abschnitt `leistungsuebersicht` ist mit semantischem `nav` und echten Ankerlinks umgesetzt. Es wurde keine neue Navigations- oder Service-Section erstellt und kein Client-JavaScript verwendet.

## 7. Einzelne Leistungsbereiche

Die Bereiche verwenden stabile IDs:

- `baumpflege`
- `baumfaellungen`
- `baumkontrolle`
- `landschaftspflege`
- `forst-und-spezialarbeiten`
- `naturschutz`
- `produkte-und-zaunbau`
- `motorsaegenkurse`
- `sturmschaeden`
- `kontakt`

`ImageText` wird fuer bildstarke Abschnitte genutzt. `FeatureGrid` stellt gleichwertige Teilbereiche dar. Kleine Listen und Hinweise werden lokal mit `Section`, `Heading` und `Card` komponiert.

## 8. Textstrategie

Die Texte sind sachlich geglaettet, aber bewusst nicht als finale Marketingtexte verstanden. Sie benennen bekannte Leistungen, vermeiden lange Textwaende und machen individuelle Abstimmung dort transparent, wo Details wie Verfuegbarkeit, Termine oder Ausfuehrung nicht bekannt sind.

## 9. Asset-Struktur

Die Service-Bilder liegen unter `public/images/services/`. Die Startseitenstruktur unter `public/images/hero/` und `public/images/about/` bleibt unveraendert.

## 10. Platzhalterbilder

Angelegt und verwendet wurden:

- `services-hero-placeholder.svg`
- `tree-care-placeholder.svg`
- `tree-felling-placeholder.svg`
- `landscape-care-placeholder.svg`
- `storm-damage-placeholder.svg`

Die SVGs laden keine externen Ressourcen, taeuschen keine realen Personen vor und sind als austauschbare Platzhalter erkennbar.

## 11. Navigation

`src/config/site.ts` verweist fuer `Leistungen` jetzt auf `/leistungen`. `Startseite` verweist auf `/`, `Ueber uns` weiterhin auf `/#ueber-uns` und `Kontakt` weiterhin auf `/#kontakt`, bis eigene Unterseiten existieren.

## 12. Aktiver Navigationszustand

Der Header setzt den aktiven Zustand ueber `Astro.url.pathname`. Auf `/leistungen` erhaelt der Link `Leistungen` `aria-current="page"` und eine sichtbare Markierung. Diese Umsetzung ist klein und ohne neue Architektur moeglich.

## 13. Kontaktabschluss

Der Kontaktabschluss nutzt vorhandene UI-Komponenten direkt in der Seite. Er enthaelt `tel:+491778998813`, `mailto:baumpflege-busse@gmx.net` und den sachlichen Hinweis auf den 24-Stunden-Notdienst bei Sturmschaeden.

## 14. Metadaten

Die Seite nutzt ueber die vorhandene Layout-API:

- Title: `Leistungen | Baumpflege Busse`
- Description: `Leistungen von Baumpflege Busse in Porta Westfalica: Baumpflege, Baumfaellungen, Beratung, Landschaftspflege, Forstarbeiten und Hilfe bei Sturmschaeden.`

Es wurden keine Keyword-Meta-Tags und keine neue SEO-Architektur eingefuehrt.

## 15. Responsive

Die Seite nutzt die bestehenden responsiven Section-Layouts. Lokale Ankernavigation, Listen, Cards, Sturmschadenbereich und Kontaktbuttons duerfen umbrechen. Es gibt keine festen Hoehen, die Text abschneiden.

## 16. Accessibility

Die Seite hat genau ein `h1`, danach eine logische `h2`/`h3`-Hierarchie, echte Links, eindeutige Ankerziele, informative Alt-Texte, sichtbare Fokuszustaende ueber die globale Baseline, `aria-current` im Header und keine leeren Listen.

## 17. Technische Pruefungen

Auszufuehren nach der Umsetzung:

- `npm run check`
- `npm run build`
- `npm run check:placeholders`
- `npm run check:release`

Der Release-Check bleibt erwartbar blockiert, solange Impressum und Datenschutz Platzhalter enthalten.

## 18. Manuelle HTML-Pruefungen

Nach dem Build wird `dist/leistungen/index.html` auf h1-Anzahl, h2/h3-Hierarchie, eindeutige IDs, leere Links, leere Alt-Attribute, `undefined`/`null`, Demo-Daten, externe Bilder, externe Fonts, Client-Skripte, korrekte Kontaktlinks, funktionierende Anker, Navigation und Lorem-ipsum geprueft. `dist/index.html` wird auf die aktualisierte Navigation geprueft.

## 19. Annahmen

- Private und gewerbliche Auftraggeber bleiben als Zielgruppenformulierung zulaessig, weil sie bereits auf der Startseite vorsichtig verwendet werden.
- Motorsaegenkurse sind ein bekanntes Leistungsthema und werden deshalb neutral, ohne konkrete Scheine, Termine, Preise oder Anerkennungen, genannt.
- Der Notdienst wird sachlich im Kontext Sturmschaeden genannt.

## 20. Bewusst nicht erfundene Inhalte

Nicht ergaenzt wurden Maschinen, Kletterverfahren, Zertifikate, Reaktionszeiten, kostenlose Leistungen, feste Preise, Garantien, Einsatzorte, Referenzen, Auftraggeber, Kursdauer, Kurstermine, Teilnahmevoraussetzungen, Lagerbestaende, Holzarten oder Liefergebiete.

## 21. Grenzen

Es wurde keine neue Dependency, kein Client-JavaScript, keine neue generische Section, kein CMS, keine Gallery, kein FAQ, kein Page Builder und keine Rechtsfreigabe umgesetzt. Echte Fotos und finale Leistungsredaktion stehen aus.

## 22. Naechste Implementierungsaufgabe

Die Unterseite `/ueber-uns` mit vorhandenen Unternehmensinhalten, Qualifikationen und Platzhalterbildern aufbauen.