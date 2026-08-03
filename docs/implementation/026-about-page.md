# 026 - Ueber-uns-Seite

## 1. Ziel

Diese Iteration setzt die statische Unterseite `/ueber-uns` fuer Baumpflege Busse GmbH vollstaendig um. Die Seite bildet Unternehmensvorstellung, Entwicklung, Arbeitsweise, Zielgruppen, Qualifikationen, Vertrauenselemente und Kontaktabschluss ab.

## 2. Ausgangslage

Vorher existierten `/`, `/leistungen`, elf Leistungsdetailseiten, `/impressum` und `/datenschutz`. `Ueber uns` war nur als Startseitenanker und kurzer Teaser vorhanden.

## 3. Inhaltsgrundlage

Verwendet wurden ausschliesslich `docs/content-migration.md`, `src/content/qualifications.ts`, bestehende Startseiteninhalte und die bereits dokumentierte Quellwebsite.

## 4. Seitenstruktur

Die Seite besteht aus Hero, Unternehmensvorstellung, Unternehmensgeschichte, Arbeitsweise, Zielgruppen, Qualifikationen, Vertrauensbereich, Anspruchsabschnitt, Kontaktabschluss und globalem Footer.

## 5. Hero

Der Hero nutzt `Hero` mit Eyebrow `Ueber uns`, genau einem `h1`, sachlicher Einleitung zu Baumpflege Busse GmbH und Tristan Busse, CTA zu `/leistungen`, CTA zu `/kontakt` und lokalem Platzhalterbild.

## 6. Unternehmensvorstellung

Die Vorstellung nutzt `ImageText` und beschreibt Tristan Busse, fachlichen Hintergrund, Schwerpunkt Baumpflege/Forst, praktische Erfahrung, Weiterbildung, professionelle Ausfuehrung und sorgfaeltigen Umgang mit Baum, Grundstueck und Umgebung.

## 7. Unternehmensgeschichte

Die Geschichte ist als semantische chronologische Liste umgesetzt. Enthalten sind Erfahrung als angestellter Baumkletterer, Start der Selbststaendigkeit 2017, alte Firmierung `T.J. Busse Baumfaellung & Baumpflege`, fachliche Entwicklung und heutige Baumpflege Busse GmbH. Der genaue Zeitpunkt der GmbH-Umfirmierung wird nicht erfunden.

## 8. Arbeitsweise

Die Arbeitsweise wird mit `FeatureGrid` dargestellt: fachgerechte Baumpflege, sichere Arbeitsweise, passende Technik, individuelle Beratung und kontinuierliche Weiterbildung.

## 9. Zielgruppen

Die dokumentierten Zielgruppen werden dargestellt: Privatkunden, gewerbliche Kunden, Staedte und Kommunen, oeffentliche Auftraggeber sowie Forst- und Landwirtschaft.

## 10. Qualifikationen

Alle Qualifikationen aus `src/content/qualifications.ts` werden gruppiert ausgegeben: Forstwirtschaftsmeister, staatlich gepruefter Fachagrarwirt fuer Baumpflege, FLL Baumkontrolleur, EAC European Tree Worker, Seilklettertechnik A+B, PSA-Pruefer, Ausbilder fuer Brennholzscheine, AS-Baum I und AS-Baum II.

## 11. Zentrale Datenquelle

Qualifikationen werden nicht in der Seite dupliziert. Die Seite importiert `qualifications` und reicht die Daten an `QualificationsList` weiter.

## 12. Optionale neue Komponente

Angelegt wurde `src/components/about/QualificationsList.astro`. Die Komponente gruppiert uebergebene Qualifikationsdaten nach den bestehenden Kategorien und rendert semantische Listen mit `Card`. Sie enthaelt keine eigenen Qualifikationsdaten und kein Client-JavaScript.

## 13. Vertrauensbereich

Der Vertrauensbereich fasst dokumentierte Punkte zusammen: ganzheitliche Baumbetrachtung, Baumkontrolle und Beratung, Seilklettertechnik sowie Ausbilder- und Prueferrollen. Pruefpflichtige Angaben werden sachlich markiert.

## 14. Kontaktabschluss

Der Kontaktabschluss nutzt `Section`, `Heading` und `ButtonLink`. Enthalten sind `tel:+491778998813`, `mailto:baumpflege-busse@gmx.net` und ein Link zu `/leistungen`. Es wird keine Reaktionszeit versprochen.

## 15. Assets

Angelegt wurden lokale SVG-Platzhalter unter `public/images/about/`:

- `ueber-uns-hero-placeholder.svg`
- `tristan-busse-placeholder.svg`
- `arbeitsweise-placeholder.svg`
- `qualifikationen-placeholder.svg`

Die Platzhalter sind lokal, neutral, ohne Marken, ohne echte Personen und ohne externe Ressourcen.

## 16. Navigation

`src/config/site.ts` verweist fuer `Ueber uns` jetzt auf `/ueber-uns`. Es wurde kein Dropdown-Menue eingefuehrt. Leistungen bleiben unveraendert erreichbar.

## 17. Startseitenanpassung

Die Startseite bleibt Teaser. Der vorhandene Unternehmensabschnitt verlinkt nun mit `Mehr ueber uns` auf `/ueber-uns`. Eine vollstaendige Unternehmensgeschichte wurde nicht auf die Startseite kopiert.

## 18. Metadaten

`/ueber-uns` nutzt individuellen Title `Ueber uns` und eine sachliche Description. Das Layout erzeugt den finalen Dokumenttitel mit Site-Namen und einen Canonical-Link ueber die bestehende Layout-Logik.

## 19. Responsive

Die Seite nutzt vorhandene responsive Sections, flexible Grids, umbrechende Buttons, `minmax(0, 1fr)` und keine festen Hoehen. Geprueft wurde `/ueber-uns` per Chrome DevTools Protocol bei 375 px, 768 px, 1024 px und 1440 px. Ergebnis: kein horizontaler Overflow; `scrollWidth` entsprach jeweils `clientWidth`, alle 9 Qualifikationskarten und alle 7 Buttons lagen innerhalb des Viewports.

## 20. Accessibility

Die Seite hat genau ein `h1`, danach logische `h2`/`h3`/`h4`-Ebenen. Chronologische Inhalte sind als `ol` umgesetzt, Zielgruppen und Qualifikationen als echte Listen. Bilder haben informative Alt-Texte, Links sind echte Links und Fokuszustaende bleiben global erhalten.

## 21. Technische Pruefungen

Ausgefuehrt:

- `npm run check`: erfolgreich, 0 Fehler, 0 Warnungen, 0 Hinweise.
- `npm run build`: erfolgreich, 16 Seiten gebaut, inklusive `/ueber-uns`.
- `npm run check:placeholders`: Informationsmodus mit 4 bekannten Rechtsseiten-Platzhaltern in `impressum` und `datenschutz`.
- `npm run check:release`: erwartbar fehlgeschlagen wegen derselben 4 Rechtsseiten-Platzhalter.

Check und Build sind erfolgreich. Der Release-Check bleibt nur wegen Rechtsseiten-Platzhaltern blockiert.

## 22. Manuelle HTML-Pruefungen

Nach dem Build wurde `dist/ueber-uns/index.html` automatisiert geprueft. Bestanden: genau ein `h1`, erwartete Ueberschriftenhierarchie, alle 9 Qualifikationen vorhanden, Qualifikationstitel nicht in `src/pages/ueber-uns.astro` hart codiert, keine leeren Links, keine leeren Alt-Attribute, keine `undefined`/`null`-Strings, keine Demo-Inhalte, kein Lorem ipsum, keine externen Bilder, keine externen Fonts, keine Client-Skripte, korrekte `tel:`-/`mailto:`-Links, Links zu `/leistungen` und `/kontakt`, eindeutige Metadaten, Header-Link `/ueber-uns`, aktiver Navigationszustand und ersetzter Startseitenlink.

## 23. Pruefbeduerftige Aussagen

Pruefpflichtig bleiben Gruendungsjahr und alte Firmierung, genauer Zeitpunkt der GmbH-Umfirmierung, Fachverband, FLL, ETW, SKT, PSA-Pruefer, Ausbilderrollen, AS-Baum I/II, Brennholzscheine, Carving-Kurse und finale Textfreigabe.

## 24. Annahmen

- Die dokumentierte Quellwebsite ist die freigegebene Arbeitsgrundlage.
- `2017` wird uebernommen, weil es in `docs/content-migration.md` dokumentiert ist.
- `/kontakt` bleibt als geplante Route verlinkt, wird aber in dieser Iteration nicht umgesetzt.

## 25. Grenzen

Nicht umgesetzt wurden Maschinenpark, Partner, Karriere, Kontaktseite, Rechtsfreigabe, echte Fotos, externe Logos, Dropdown-Navigation, neue Dependencies, CMS, Page Builder, Section Registry oder Client-JavaScript.

## 26. Naechste Implementierungsaufgabe

Die Unterseite `/maschinenpark` mit vollstaendigen Maschinenkategorien, technischen Stichpunkten und lokalen Platzhalterbildern umsetzen.


