# 027 - Maschinenpark-Seite

## 1. Ziel

Diese Iteration setzt die statische Unterseite `/maschinenpark` fuer Baumpflege Busse GmbH um. Die Seite bildet den in `docs/content-migration.md` dokumentierten Maschinenpark strukturiert, bildorientiert und mit Pruefhinweisen ab.

## 2. Ausgangslage

Vorher waren `/`, `/leistungen`, elf Leistungsdetailseiten, `/ueber-uns`, `/impressum` und `/datenschutz` vorhanden. Der Maschinenpark war nur in der Migrationsmatrix geplant und noch nicht als Route umgesetzt.

## 3. Inhaltsgrundlage

Verwendet wurden ausschliesslich `docs/content-migration.md`, die dort dokumentierten Inhalte der alten Maschinenparkseite und bestehende Projektmuster. Es wurden keine Maschinen, Modelle oder technischen Leistungsdaten ergaenzt.

## 4. Seitenstruktur

Die Seite besteht aus Hero, Einleitung, Kategorieuebersicht, hervorgehobenen wichtigen Maschinen, vollstaendiger Maschinenuebersicht, Bereich fuer ergaenzende Ausruestung und Sicherheit, Leistungsbezug, Hinweis zur Technik und Kontaktabschluss.

## 5. Datenmodell

`src/content/machinery.ts` definiert ein kleines typisiertes Modell mit `id`, `name`, `category`, `shortDescription`, `description`, `highlights`, `image`, `imageAlt` ueber `image.alt`, optionalen `technicalDetails`, optionalen `relatedServiceSlugs`, `verificationRequired` und optional `featured`.

## 6. Maschinenbestand

Erfasst sind 12 Maschinen beziehungsweise Ausruestungsgruppen: Ruthmann Hubsteiger beziehungsweise Hubarbeitsbuehne, FSI Stubbenfraese, Allrad-Sprinter und Kippanhaenger, Kubota Minibagger mit Anbaugeraeten, Heizohack HM 6-300 VM, GreenMech Raupenhaecksler, Haecksler-Profi, Remarc LS EPS, Motorsaegen von Husqvarna und Stihl, Nordforest Spillwinde, Verkehrssicherungsanhaenger sowie ergaenzende Kleingeraete und Ausruestung.

## 7. Kategorien

Die Maschinen werden in sechs Kategorien gruppiert: Hoehenzugang und Baumpflege, Erd- und Wurzelarbeiten, Haeckseln und Aufbereitung, Transport und Logistik, Motorsaegen und Forstausruestung sowie Verkehrssicherung und Kleingeraete.

## 8. Hero

Der Hero nutzt `Hero` mit Eyebrow `Maschinenpark`, genau einem `h1`, sachlicher Einleitung, CTA zu `/leistungen`, CTA zu `/kontakt` und lokalem Hero-Platzhalterbild.

## 9. Einleitung

Die Einleitung erklaert, dass Technik passend zu Aufgabe, Standort, Zugaenglichkeit und Umfeld gewaehlt wird. Sie formuliert keine Effizienz-, Sicherheits- oder Verfuegbarkeitsgarantien.

## 10. Maschinendarstellung

Jede Maschine zeigt Name, Kategorie, Beschreibung, Stichpunkte, optional technische Angaben, lokales Platzhalterbild und passende Leistungslinks. Technische Angaben werden als echte Listen gerendert.

## 11. Wichtige Maschinen

Visuell hervorgehoben werden Hubarbeitsbuehne, Stubbenfraese, Minibagger, Heizohack HM 6-300 VM und GreenMech Raupenhaecksler, weil diese in der Migrationsmatrix mit konkretem Aufgabenbezug oder technischen Angaben dokumentiert sind.

## 12. Ergaenzende Ausruestung

Allrad-Sprinter und Kippanhaenger, Remarc LS EPS, Motorsaegen, Nordforest Spillwinde, Verkehrssicherungsanhaenger sowie Kleingeraete werden im Bereich zu Sicherheit, Transport und ergaenzender Ausruestung zusammengefasst.

## 13. Verbindung zu Leistungen

Maschinen verlinken nur auf bestehende Service-Slugs aus `src/content/services.ts`, zum Beispiel Baumpflege und Faellungen, Boden- und Erdarbeiten, Hackschnitzel, Landschaftspflege und Sturmschadenservice. Die Datenquelle validiert unbekannte Service-Slugs beim Import.

## 14. Optionale neue Komponente

Angelegt wurde `src/components/machinery/MachineryGrid.astro`. Die Komponente erhaelt gruppierte Maschinendaten als Props, rendert Karten, Listen und Service-Links und enthaelt keine eigenen Maschinendaten, Filterlogik oder Client-JavaScript.

## 15. Assets

Angelegt wurden 13 lokale SVG-Platzhalter unter `public/images/machinery/`, inklusive Hero und je dokumentierter Maschine beziehungsweise Ausruestungsgruppe.

## 16. Platzhalterstrategie

Die SVGs deuten Maschinenarten abstrakt an, laden keine externen Ressourcen, enthalten keine Markenlogos und taeuschen keine exakten Produktabbildungen vor. Sie koennen spaeter dateibasiert ersetzt werden.

## 17. Navigation

`src/config/site.ts` enthaelt nun den flachen Hauptnavigationslink `Maschinenpark` zu `/maschinenpark`. Es wurde kein Dropdown eingefuehrt. Header-Aktivzustand funktioniert ueber die bestehende Pfadlogik.

## 18. Footer

Der Footer rendert Navigation aus `siteConfig.navigation` und enthaelt damit automatisch `/maschinenpark`, ohne eine zweite Linkgruppe zu erzeugen.

## 19. Metadaten

`/maschinenpark` nutzt individuellen Title `Maschinenpark`, eine sachliche Description und den Canonical-Link aus der bestehenden Layout-Logik. Es gibt keine Keyword-Meta-Tags.

## 20. Responsive

Geprueft wurden 375 px, 768 px, 1024 px und 1440 px per Headless-Chrome-Auswertung der gebauten Seite. Ergebnis: kein horizontaler Ueberlauf, genau ein `h1`, Header-Link und Footer vorhanden, 12 Maschinenkarten und 5 hervorgehobene Maschinenkarten sichtbar, keine Karten oder CTA-Flaechen ausserhalb des Viewports.

## 21. Accessibility

Die Seite hat genau ein `h1`, danach logische `h2`/`h3`/`h4`-Ebenen. Technische Angaben und Maschinenlisten sind echte Listen. Bilder haben informative Alt-Texte, Links sind verstaendlich, Fokuszustaende bleiben global sichtbar.

## 22. Technische Pruefungen

Ausgefuehrt:

- `npm run check`: erfolgreich, keine Errors, Warnings oder Hints.
- `npm run build`: erfolgreich, 17 Seiten gebaut, inklusive `/maschinenpark/`.
- `npm run check:placeholders`: erfolgreich, nur die bekannten Rechtsseiten-Platzhalter in Impressum und Datenschutz.
- `npm run check:release`: erwartungsgemaess blockiert, ausschliesslich wegen der bekannten Rechtsseiten-Platzhalter.

## 23. Manuelle HTML-Pruefungen

`dist/maschinenpark/index.html` wurde geprueft auf genau ein `h1`, logische Ueberschriftenhierarchie, alle dokumentierten Maschinen, leere Links, leere Alt-Attribute, `undefined`/`null`, Demo-Inhalte, Lorem ipsum, externe Bilder, externe Fonts, Client-Skripte, Links zu `/leistungen` und `/kontakt`, gueltige Service-Links, Metadaten, Header-Link, aktiven Zustand, Footer-Link und Start-/Ueber-uns-Verlinkung. Ergebnis: keine Auffaelligkeiten.

## 24. Pruefbeduerftige Angaben

Pruefpflichtig bleiben alle Maschinenmodelle, technischer Bestand, Hubsteiger bis 23 m, Heizohack bis 35 cm, GreenMech bis 22 cm, Westtech bis ca. 20 cm, Remarc 9 m Sauggarnitur, Markenangaben Husqvarna/Stihl, Verkehrssicherungsausruestung, Kleingeraeteumfang und echter Bildbestand.

## 25. Annahmen

- Die Migrationsmatrix ist die verbindliche Inhaltsgrundlage.
- `/kontakt` bleibt als geplante Zielroute fuer CTAs verlinkt, obwohl die Kontaktseite noch nicht umgesetzt ist.
- Die im Altinhalt dokumentierte Zusammenarbeit mit Forstservice Wollbrink wird auf der Maschinenparkseite nicht vertieft, weil die Partnerseite dafuer vorgesehen ist.

## 26. Grenzen

Nicht umgesetzt wurden Partner, Karriere, Kontaktseite, Rechtsfreigabe, echte Fotos, externe Logos, neue Dependencies, CMS, Page Builder, Section Registry, allgemeine Inventarsoftware, Dropdown-Navigation, Slider, Karussell oder Client-JavaScript.

## 27. Naechste Implementierungsaufgabe

Die Unterseite `/partner` mit vollstaendigen Partnerinformationen, externen Links und lokalen Logo-Platzhaltern umsetzen.
