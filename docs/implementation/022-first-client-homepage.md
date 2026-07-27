# 022 - Erste Kunden-Startseite

## 1. Ziel

Die sichtbare Blueprint-Demo wurde in eine erste echte Startseite fuer Baumpflege Busse GmbH ueberfuehrt. Ziel war keine neue Section-Entwicklung, sondern eine produktionsnahe Seitenbasis mit echten Stammdaten, klarer visueller Richtung, lokalen Platzhalterbildern und sauberen Ankerzielen.

## 2. Ausgangslage

Vor der Umsetzung enthielt die Startseite noch Demo-Hero, generische Feature-Texte, einen Demo-Prozessabschnitt und Blueprint-Kontakttexte. Die Site-Konfiguration enthielt `example.org`, Beispielkontakt und generische Tagline. `docs/project-plan.md` war im Arbeitsbaum nicht vorhanden und wurde neu angelegt.

## 3. Verwendete bekannte Unternehmensdaten

- Baumpflege Busse GmbH
- Geschaeftsfuehrer Tristan Busse
- Eisberger Straße 209, 32457 Porta Westfalica
- Telefon 0177 8998813
- E-Mail baumpflege-busse@gmx.net
- Forstwirtschaftsmeister
- staatlich gepruefter Fachagrarwirt fuer Baumpflege
- 24-Stunden-Notdienst bei Sturmschaeden

## 4. Bewusst nicht uebernommene oder nicht erfundene Angaben

Nicht ergaenzt wurden Gruendungsjahr, Mitarbeiterzahl, Referenzen, Verbandsmitgliedschaften, kostenlose Leistungen, Garantien, Reaktionszeiten, Oeffnungszeiten, konkrete Maschinen, Einsatzorte ausserhalb der bekannten Region und zusaetzliche Zertifikate.

## 5. Designrichtung

Die Startseite ist ruhig, hochwertig, ehrlich, robust, naturverbunden, fachlich und regional ausgerichtet. Die Gestaltung vermeidet klischeehafte Waldoptik, aggressive Baumfaeller-Aesthetik, externe Fonts, Animationen und dekorative Ueberlagerungen.

## 6. Farbentscheidung

Die semantischen Tokens wurden auf sehr dunkles Waldgruen als Primaerfarbe, gedämpftes Salbeigruen als Sekundaerfarbe, warme helle Hintergruende, dunkle Textfarben und zurueckhaltende Rahmen umgestellt. Farbwerte liegen zentral in `src/styles/tokens.css`.

## 7. Typografieentscheidung

Es bleibt bei einer System-Font-Strategie. Ueberschriften sind kraeftig und kompakt, Fliesstext bleibt neutral und gut lesbar. Es wurden keine externen Fonts eingebunden.

## 8. Asset-Struktur

Angelegt wurde die lokale Struktur unter `public/images/`:

- `hero/`
- `about/`
- `services/`
- `team/`
- `gallery/`
- `logos/`
- `placeholders/`

Leere Zielordner erhalten `.gitkeep`, damit die Struktur versionierbar bleibt.

## 9. Platzhalterstrategie

Hero und About nutzen lokale SVG-Platzhalter direkt in den spaeteren Zielordnern:

- `/images/hero/hero-placeholder.svg`
- `/images/about/about-placeholder.svg`

Die Pfade sind bewusst stabil, damit echte Fotos spaeter ohne Komponentenumbau ersetzt werden koennen. Die Platzhalter sind als Platzhalter erkennbar und taeuschen keine realen Personen oder Marken vor.

## 10. Site-Config-Aenderungen

`src/config/site.ts` enthaelt jetzt echte bekannte Daten fuer Name, Kurzname, URL, Locale, Beschreibung, Geschaeftsfuehrer, Kontakt, Adresse, Navigation und Standard-CTA. `src/schemas/site-config.ts` wurde um `business.representative` erweitert.

## 11. Header

Der Header verwendet die Wortmarke `Baumpflege Busse`, funktionierende Startseitenanker, einen neutralen CTA `Anfrage stellen` und eine zurueckhaltende Notdienst-Telefonanzeige.

## 12. Hero

Der Hero positioniert den Betrieb als Meisterbetrieb aus Porta Westfalica, nutzt einen lokalen Bildplatzhalter und verweist auf `#kontakt` sowie `#leistungen`. Es bleibt genau ein sichtbares `h1` erhalten.

## 13. Hauptleistungen

Die Hauptleistungsuebersicht nutzt `FeatureGrid` mit sechs gebuendelten Leistungsfeldern: Baumpflege und Kronenarbeiten, Baumfaellungen, Baumkontrolle und Beratung, Gehoelz- und Landschaftspflege, Forst- und Spezialarbeiten sowie Sturmschadenbeseitigung. Es wurden keine Links zu noch nicht vorhandenen Detailseiten gesetzt.

## 14. Unternehmensabschnitt

Der Ueber-uns-Abschnitt nutzt `ImageText` mit bekanntem Standort, Leitung durch Tristan Busse und den zwei belegten Qualifikationen. Nicht bekannte Unternehmenshistorie wurde nicht ergaenzt.

## 15. Kompetenzabschnitt

Mangels eigener Credentials-Section wird `FeatureGrid` fuer vier gleichwertige Kompetenzpunkte verwendet. Die beiden Qualifikationen sind als konkrete Abschluesse formuliert; Beratung und Planung sind als Arbeitsweise, nicht als Zertifikat, beschrieben.

## 16. Einsatzgebiet

Das Einsatzgebiet wurde mit `Section`, `Heading` und einem kleinen Adressblock direkt in `index.astro` umgesetzt. Es nennt Porta Westfalica und die Region, aber keine erfundene Ortsliste oder Kilometerzahl.

## 17. Kontaktabschluss

Der Kontaktabschluss nutzt vorhandene UI-Komponenten, keine neue `ContactCta`-Section. Er enthaelt Telefon, E-Mail, sachliche Notdienst-Erwaehnung und vermeidet kostenlose oder garantierte Leistungen.

## 18. Footer

Der Footer zeigt Baumpflege Busse GmbH, Geschaeftsfuehrer Tristan Busse, Adresse, Telefon, E-Mail, Navigation, Impressum, Datenschutz und das laufende Jahr.

## 19. SEO-Grundlage

Die Startseite nutzt den Title `Baumpflege Busse | Baumpflege in Porta Westfalica` und eine sachliche Description ohne Keyword-Spam. Es wurde keine neue strukturierte Datenarchitektur eingefuehrt.

## 20. Entfernte Demo-Reste

Von der sichtbaren Startseite entfernt wurden Demo-Hero, generische Feature-Texte, Demo-Prozessstruktur, Blueprint-Kontakttexte, Beispiel-Mail, Beispieltelefon, `example.org` aus der Config und generische Blueprint-Tagline.

## 21. Responsive Umsetzung

Die vorhandenen Sections bleiben mobil einspaltig und wechseln auf groesseren Viewports in die vorgesehenen Layouts. Header und Footer nutzen flexible Wraps. Kontaktbuttons umbrechen bei schmaler Breite.

## 22. Accessibility

Die Seite behaelt Skip-Link und Hauptinhalts-Semantik ueber das Layout. Hero erzeugt ein `h1`, Sections erzeugen `h2`, FeatureGrid-Items `h3`. Links sind echte Anker mit verstaendlichen Texten. Platzhalterbilder besitzen informative Alt-Texte.

## 23. Technische Pruefungen

Auszufuehren nach der Umsetzung:

- `npm run check`
- `npm run build`
- `npm run check:placeholders`
- `npm run check:release`

## 24. Manuelle Pruefungen

Nach dem Build wird `dist/index.html` auf h1-Anzahl, Heading-Hierarchie, eindeutige IDs, leere Links, leere Alt-Attribute, `undefined`/`null`, Demo-Reste, korrekte `tel:`-/`mailto:`-Links, externe Bilder und Client-Skripte geprueft.

## 25. Bekannte Rechtsblocker

Impressum und Datenschutz sind nicht rechtlich freigegeben. `noindex` und Release-Blocker duerfen nicht umgangen werden.

## 26. Annahmen

- Die Domain `https://www.baumpflege-busse.de` ist die geplante oeffentliche URL.
- Die Navigation bleibt bis zur Unterseitenumsetzung bei Startseitenankern.
- Der 24-Stunden-Notdienst bezieht sich sachlich auf Sturmschaeden.

## 27. Grenzen

Es wurden keine neuen generischen Sections, keine neuen Dependencies, keine Remote-Bilder, keine externen Fonts, keine Rechtsfreigabe, keine echten Fotos, keine Leistungsunterseiten und kein Formular implementiert.

## 28. Naechste empfohlene Implementierungsaufgabe

Die Unterseite `/leistungen` mit echten ausfuehrlichen Leistungsinhalten aufbauen.