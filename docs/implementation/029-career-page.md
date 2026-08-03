# 029 - Karriere-Seite

## 1. Ziel

Diese Iteration setzt die statische Unterseite `/karriere` fuer Baumpflege Busse GmbH um. Die Seite bildet die dokumentierten Karriereinhalte der bisherigen Website sympathisch, regional und ohne Konzern-Karriereoptik ab.

## 2. Ausgangslage

Vorher waren `/`, `/leistungen`, elf Leistungsdetailseiten, `/ueber-uns`, `/maschinenpark`, `/partner`, `/impressum` und `/datenschutz` vorhanden. Die Karriereseite war in der Migrationsmatrix geplant und noch nicht als Route umgesetzt.

## 3. Inhaltsgrundlage

Verwendet wurden ausschliesslich `docs/content-migration.md`, die dort dokumentierten Inhalte der alten Karriereseite und bestehende Unternehmens-, Leistungs- und Maschinenparkinformationen. Es wurden keine Stellen, Benefits, Gehaelter, Ansprechpartner, Ausbildungsplaetze oder Karrierewege ergaenzt.

## 4. Seitenstruktur

Die Seite besteht aus Hero, Einleitung, Arbeiten-im-Betrieb-Abschnitt, Arbeitsweise, pruefpflichtigem Stellenprofil, Ausbildung und Berufseinstieg, Anforderungen, Arbeitsalltag, Bewerbungsweg und Bewerbungs-CTA.

## 5. Hero

Der Hero nutzt Eyebrow `Karriere`, genau ein `h1` mit `Gemeinsam draussen etwas bewegen`, sachliche Ansprache, CTA zu `/kontakt`, zweiten CTA zu `/ueber-uns` und lokales Hero-Platzhalterbild.

## 6. Arbeitgeberdarstellung

Die Arbeitgeberdarstellung beschreibt praktische Arbeit im Freien, wechselnde Aufgaben, Teamabstimmung, Werkzeuge, Maschinen und Verantwortung fuer fachgerechte Ablaufe. Gefaehrliche Taetigkeiten werden nicht romantisiert.

## 7. Gesuchte Profile

Uebernommen wurde nur das dokumentierte Profil `Fachpersonal im Bereich Baumpflege (m/w/d)`. Es wird nicht als garantiert offene Stelle formuliert, sondern als pruefpflichtiger Karriereinhalt.

## 8. Ausbildung und Berufseinstieg

Die Seite nennt Ausbildung im Garten- und Landschaftsbau, in der Forstwirtschaft oder Landwirtschaft nur als dokumentierte Profilgrundlage. Konkrete Ausbildungsplaetze oder Bewerbungsfristen werden nicht behauptet.

## 9. Anforderungen

Anforderungen werden als Kombination aus dokumentierten Profilpunkten und allgemein aus der Arbeit ableitbaren Eigenschaften dargestellt: praktische Arbeit im Freien, Zuverlaessigkeit, Verantwortungsbewusstsein, Teamfaehigkeit und sorgsamer Umgang mit Werkzeugen und Maschinen.

## 10. Arbeitsalltag

Der Arbeitsalltag wird nicht als feste Routine beschrieben. Genannt werden dokumentierte Taetigkeitsfelder: Baum- und Gehoelzpflege, Faellarbeiten, Haecksel- und Aufraeumarbeiten, Schutzmassnahmen, Maschinen- und Materialbezug.

## 11. Bewerbungsweg

Es wurde kein Bewerbungsportal und kein eigenes Formular umgesetzt. Die Seite verweist auf `/kontakt` und bietet die bestehende Firmen-E-Mail als Kontaktweg an. Die finale Bewerbungsadresse bleibt pruefpflichtig.

## 12. Datenmodell

`src/content/careers.ts` enthaelt ein kleines typisiertes Modell fuer genau ein dokumentiertes Stellenprofil mit `id`, `title`, `status`, `employmentType`, `summary`, `tasks`, `profile` und `verificationRequired`. Es ist keine Jobdatenbank.

## 13. Komponenten

Genutzt wurden vorhandene Komponenten: `Hero`, `ImageText`, `FeatureGrid`, `Section`, `Heading`, `Card` und `ButtonLink`. Es wurde keine neue Komponente angelegt.

## 14. Assets

Angelegt wurden lokale SVG-Platzhalter unter `public/images/careers/`:

- `karriere-hero-placeholder.svg`
- `karriere-team-placeholder.svg`
- `karriere-arbeit-placeholder.svg`

Die Platzhalter laden keine externen Ressourcen, zeigen keine realen Personen und enthalten keine Markenlogos.

## 15. Navigation

`src/config/site.ts` enthaelt nun den flachen Hauptnavigationslink `Karriere` zu `/karriere`. Es wurde kein Dropdown eingefuehrt.

## 16. Footer

Der Footer rendert Navigation aus `siteConfig.navigation` und enthaelt damit automatisch `/karriere`, ohne neue doppelte Linkgruppe.

## 17. Metadaten

`/karriere` nutzt individuellen Title `Karriere`, eine sachliche Description und den Canonical-Link aus der bestehenden Layout-Logik. Es gibt keine Keyword-Meta-Tags.

## 18. Responsive

Geprueft wurden 375 px, 768 px, 1024 px und 1440 px per Headless-Chrome-Auswertung der gebauten Seite. Ergebnis: kein horizontaler Ueberlauf, genau ein `h1`, 3 lokale Bilder, 7 Navigationslinks, 7 Feature-Karten, Header-Link und Footer vorhanden, keine Karten oder CTA-Flaechen ausserhalb des Viewports.

## 19. Accessibility

Die Seite hat genau ein `h1`, danach logische `h2`/`h3`/`h4`-Ebenen. Aufgaben, Profilpunkte, Anforderungen und Bewerbungsweg sind echte Listen. Bilder haben informative Alt-Texte und Links sind verstaendlich.

## 20. Technische Pruefungen

Ausgefuehrt:

- `npm run check`: erfolgreich, keine Errors, Warnings oder Hints.
- `npm run build`: erfolgreich, 19 Seiten gebaut, inklusive `/karriere/`.
- `npm run check:placeholders`: erfolgreich, nur die bekannten Rechtsseiten-Platzhalter in Impressum und Datenschutz.
- `npm run check:release`: erwartungsgemaess blockiert, ausschliesslich wegen der bekannten Rechtsseiten-Platzhalter.

## 21. Manuelle HTML-Pruefung

`dist/karriere/index.html` wurde geprueft auf genau ein `h1`, Ueberschriftenhierarchie, keine erfundenen offenen Stellen, Benefits, Gehaelter oder Ansprechpartner, leere Links, leere Alt-Attribute, `undefined`/`null`, Demo-Inhalte, Lorem ipsum, externe Bilder, externe Fonts, Client-Skripte, Links zu `/kontakt` und `/ueber-uns`, Metadaten, Header-Link, aktiven Zustand und Footer-Link. Ergebnis: keine Auffaelligkeiten.

## 22. Pruefbeduerftige Angaben

Pruefpflichtig bleiben Stellenstatus, Vollzeit/Teilzeit nach Ruecksprache, Anforderungen, Qualifikationen, Weiterbildung intern/extern, Bewerbungsadresse, konkrete Ansprechpartner und echte Mitarbeiterfotos.

## 23. Annahmen

- Die Migrationsmatrix ist die verbindliche Inhaltsgrundlage.
- `/kontakt` bleibt als geplante Zielroute fuer CTAs verlinkt, obwohl die Kontaktseite noch nicht umgesetzt ist.
- Die bestehende Firmen-E-Mail darf als allgemeiner Kontaktweg angeboten werden; die finale Bewerbungsadresse bleibt zu bestaetigen.

## 24. Grenzen

Nicht umgesetzt wurden Kontaktseite, Bewerbungsformular, Bewerbungsportal, Jobdatenbank, neue Komponente, neue Dependencies, CMS, Page Builder, Section Registry, Dropdown-Navigation, echte Fotos, Benefits, Gehaelter, Ansprechpartner, garantierte Stellenverfuegbarkeit oder Rechtsfreigabe.

## 25. Naechste Implementierungsaufgabe

Die Unterseite `/kontakt` mit Kontaktdaten, Erreichbarkeit, Einsatzgebiet und schlankem Kontaktformular umsetzen.
