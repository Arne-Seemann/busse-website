# 025 - Service-Content-Architektur

## 1. Ziel

Diese Iteration legt eine typsichere Content-Datenstruktur fuer Leistungen und Qualifikationen an und generiert alle elf Leistungsdetailseiten statisch aus einer zentralen Datenquelle.

## 2. Ausgangslage

Vorher existierten `/`, `/leistungen`, `/impressum` und `/datenschutz`. Die Leistungsuebersicht enthielt bereits bekannte Leistungsthemen, aber noch keine Detailrouten und keine zentrale Service-Datenquelle.

## 3. Architekturentscheidung

Die Inhalte liegen in `src/content/`, weil dieses Verzeichnis bereits in der Projektarchitektur fuer strukturierte Inhalte vorgesehen ist. Es wurden keine Astro Content Collections eingefuehrt, da elf statische Datensaetze mit TypeScript-Modulen einfacher und nachvollziehbarer bleiben.

## 4. Datenmodell

`src/content/services.ts` definiert ein kleines Service-Modell mit:

- `slug`
- `title`
- `shortTitle`
- `eyebrow`
- `description`
- `seoTitle`
- `seoDescription`
- `heroImage`
- `heroImageAlt`
- `intro`
- `sections`
- `category`
- optional `highlights`
- optional `bullets`
- optional `notice`
- optional `contactHint`
- `relatedServices`
- optional `needsVerification`

Die Service-Abschnitte nutzen ein kleines Union-Modell fuer `text`, `bulletList`, `imageText` und `notice`. Es gibt keine dynamische Komponentenregistrierung und keine frei konfigurierbare Layout-Engine.

## 5. Service-Daten

Die zentrale Liste enthaelt genau diese elf Services:

- `baumfaellungen-und-baumpflege`
- `beratung`
- `boden-und-erdarbeiten`
- `hecken-und-formschnitt`
- `landschaftspflege`
- `motorsaegen-lehrgaenge`
- `naturschutz-und-baubegleitung`
- `brennholz`
- `hackschnitzel`
- `sturmschadenservice`
- `zaunbau`

Die alte fehlerhafte Sturmschadenroute wird nicht erzeugt.

## 6. Qualifikationsdaten

`src/content/qualifications.ts` enthaelt zentral:

- Forstwirtschaftsmeister
- staatlich gepruefter Fachagrarwirt fuer Baumpflege
- FLL Baumkontrolleur
- EAC European Tree Worker
- Seilklettertechnik A+B
- PSA-Pruefer
- Ausbilder fuer Brennholzscheine
- AS-Baum I
- AS-Baum II

Das Modell unterscheidet formale Abschluesse, Zertifizierungen, Lehrgangsqualifikationen sowie Pruefer- oder Ausbilderrollen.

## 7. Dynamic Route

`src/pages/leistungen/[slug].astro` rendert alle Leistungsdetailseiten aus den Service-Daten. Jede Seite nutzt `Layout`, `Hero` und `ServiceContent`.

## 8. getStaticPaths

`getStaticPaths()` mappt `services` auf statische Routen. Unbekannte Slugs werden dadurch nicht generiert. Die alte Route `/leistungen/24-stunden-sturmschaedenbeseitung` bleibt bewusst aus.

## 9. Rendering-Strategie

`src/components/services/ServiceContent.astro` rendert die einfachen Inhaltsbloecke, Related Services und den Kontaktabschluss. Die Komponente ist projektspezifisch und nutzt vorhandene UI-Bausteine.

## 10. Leistungsuebersicht

`src/pages/leistungen.astro` speist Hauptleistungen und ergaenzende Leistungen aus `src/content/services.ts`. Alle elf Leistungen sind sichtbar und verlinken auf echte Detailseiten.

## 11. Startseitenanpassung

Die Startseite wurde minimal angepasst. Die vorhandenen Leistungskarten verlinken nun auf `/leistungen` oder passende Detailseiten. Die Startseitenstruktur wurde nicht neu gestaltet.

## 12. Related Services

Jede Service-Seite enthaelt zwei bis vier verwandte Leistungen. Die Referenzen laufen ueber Slugs. Build-Time-Validierung verhindert unbekannte Slugs, Selbstreferenzen und doppelte Related-Slugs.

## 13. Asset-Struktur

Unter `public/images/services/` wurden elf lokale SVG-Platzhalter fuer die Detailseiten angelegt.

## 14. Platzhalterstrategie

Die Platzhalter sind lokal, visuell zusammenhaengend, unterscheiden sich leicht je Leistung, enthalten keine echten Personen, keine Marken und laden keine externen Ressourcen. Sie koennen spaeter durch gleich benannte echte Bilder ersetzt werden.

## 15. Navigation

Die Hauptnavigation bleibt flach und uebersichtlich. Detailseiten sind ueber `/leistungen` erreichbar. Es wurde kein Dropdown-Menue umgesetzt.

## 16. Aktiver Navigationszustand

Auf `/leistungen` erhaelt der Hauptlink `Leistungen` weiterhin `aria-current=\"page\"`. Auf `/leistungen/*` wird derselbe Link als aktiver Bereich ueber `data-active-area=\"true\"` markiert, weil `aria-current=\"page\"` fuer den Uebersichtslink auf Detailseiten semantisch nicht exakt waere.

## 17. Metadaten

Alle Detailseiten erhalten individuelle `seoTitle`- und `seoDescription`-Werte aus der Datenquelle. `Layout` erzeugt zusaetzlich Canonical-Links auf Basis von `siteConfig.site.url`.

## 18. Validierung

`src/content/services.ts` prueft beim Import:

- genau elf Services
- alle erwarteten Slugs vorhanden
- keine unerwarteten Slugs
- Slug eindeutig und nicht leer
- Title, Description, SEO-Title, SEO-Description nicht leer
- Hero-Bildpfad und Alt-Text nicht leer
- mindestens ein Inhaltsabschnitt
- Related Services existieren
- keine Selbstreferenz
- keine doppelten Related-Slugs

## 19. Responsive

Die Umsetzung nutzt flexible Grid-Layouts, vorhandene Section-Abstaende, umbrechende Button-Zeilen und keine festen Hoehen. Relevante Breiten fuer die Pruefung sind 375 px, 768 px, 1024 px und 1440 px.

## 20. Accessibility

Jede Detailseite hat genau ein sichtbares `h1` im Hero. Danach folgen `h2` und `h3` in logischer Reihenfolge. Listen sind echte Listen, Links sind echte Links, Alt-Texte sind nicht leer, Fokuszustaende bleiben global sichtbar.

## 21. Technische Pruefungen

Auszufuehren:

- `npm run check`
- `npm run build`
- `npm run check:placeholders`
- `npm run check:release`

Der Release-Check bleibt erwartbar nur wegen der Rechtsseiten-Platzhalter blockiert.

## 22. Manuelle HTML-Pruefungen

Nach dem Build werden mindestens geprueft:

- `dist/leistungen/index.html`
- `dist/leistungen/baumfaellungen-und-baumpflege/index.html`
- `dist/leistungen/motorsaegen-lehrgaenge/index.html`
- `dist/leistungen/sturmschadenservice/index.html`

Pruefpunkte bestanden: ein `h1`, keine leeren Links, keine leeren Alt-Attribute, keine `undefined`/`null`-Strings, keine Demo-Inhalte, kein Lorem ipsum, keine externen Bilder oder Fonts, keine neuen Client-Skripte, korrekte `tel:`-/`mailto:`-Links, Related-Service-Links, Ruecklink zu `/leistungen`, alle elf erwarteten Detailrouten vorhanden und alte fehlerhafte Sturmschadenroute nicht generiert.

## 23. Pruefbeduerftige Inhalte

Pruefpflichtig bleiben Fachverband, FLL, ETW, SKT, PSA-Pruefer, Ausbilderrollen, Kursangebote, SVLFG-Bezug, Bundesnaturschutzgesetz- und BGB-Hinweise, Maschinenangaben, Brennholz- und Hackschnitzelverfuegbarkeit, Liefermoeglichkeiten, Preise, Notdienst, Zaunbau-Leistungsumfang und rechtliche Angaben.

## 24. Annahmen

- Die Inhalte aus `docs/content-migration.md` sind die Arbeitsgrundlage.
- `/kontakt` bleibt als geplante Zielroute fuer Service-CTAs bestehen, wird aber in dieser Iteration nicht umgesetzt.
- Zaunbau bleibt technisch vorhanden, obwohl der vollstaendige Quellinhalt noch nachgefasst werden muss.

## 25. Grenzen

Nicht umgesetzt wurden CMS, Page Builder, Section Registry, Content Collections, neue Dependencies, Dropdown-Navigation, Kontaktseite, Ueber-uns-Seite, Maschinenpark, Partner, Karriere, Rechtsfreigabe und echte Bilder.

## 26. Naechste Implementierungsaufgabe

Die Unterseite `/ueber-uns` mit vollstaendiger Unternehmensgeschichte, zentralen Qualifikationsdaten und lokalen Platzhalterbildern umsetzen.

