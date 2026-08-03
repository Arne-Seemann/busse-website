# 028 - Partner-Seite

## 1. Ziel

Diese Iteration setzt die statische Unterseite `/partner` fuer Baumpflege Busse GmbH um. Die Seite bildet den dokumentierten Partner Forstservice Wollbrink mit Zusammenarbeit, Leistungsbezug, lokalen Platzhalterbildern und Pruefhinweisen ab.

## 2. Ausgangslage

Vorher waren `/`, `/leistungen`, elf Leistungsdetailseiten, `/ueber-uns`, `/maschinenpark`, `/impressum` und `/datenschutz` vorhanden. Die Partnerseite war in der Migrationsmatrix geplant und noch nicht als Route umgesetzt.

## 3. Inhaltsgrundlage

Verwendet wurden ausschliesslich `docs/content-migration.md`, die dort dokumentierten Inhalte der alten Partnerseite und bestehende Projektmuster. Es wurden keine weiteren Partner, URLs, Logos, Zertifikate, Preise oder Verfuegbarkeiten ergaenzt.

## 4. Datenmodell

`src/content/partners.ts` definiert ein kleines typisiertes Partner-Modell mit `id`, `name`, `eyebrow`, `shortDescription`, `description`, `collaboration`, `services`, optionalen `qualifications`, optional `externalUrl`, `logo`, `image` und `verificationRequired`.

## 5. Partnerdaten

Erfasst ist genau ein Partner: Forstservice Wollbrink. Der Datensatz enthaelt die dokumentierten Zusammenarbeitsbereiche Rueckearbeiten mit Funkraupe, Brennholz-Aufarbeitung mit mobilem Saegespaltautomat, Brennholz-Verkauf, Wurzelstockfraese sowie Weiterverarbeitung zu Brennholz und Hackschnitzeln.

## 6. RAL-GZ-Angaben

Die dokumentierten Angaben `RAL-GZ 224/1 Holzernte` und `RAL-GZ 224/2 Holzruecken` werden sachlich dargestellt und als pruefpflichtig markiert.

## 7. Route

`src/pages/partner.astro` rendert `/partner` statisch. Es gibt keine Dynamic Route und keine weiteren Partnerseiten.

## 8. Rendering-Strategie

Die Seite nutzt vorhandene Komponenten: `Hero`, `ImageText`, `FeatureGrid`, `Section`, `Heading`, `Card` und `ButtonLink`. Es wurde keine neue Komponente angelegt, weil die vorhandenen Bausteine ausreichen.

## 9. Seitenstruktur

Die Seite besteht aus Hero, Einleitung mit Pruefhinweis, Partnerdarstellung, Logo-Bereich, Zusammenarbeitsliste, RAL-GZ-Hinweisen, Vertrauensabschnitt, Leistungsbezug und Kontaktabschluss.

## 10. Assets

Angelegt wurden lokale SVG-Platzhalter unter `public/images/partners/`:

- `partner-hero-placeholder.svg`
- `forstservice-wollbrink-placeholder.svg`

Die Platzhalter enthalten keine echten Logos, keine externen Bilder und keine externen Ressourcen.

## 11. Navigation

`src/config/site.ts` enthaelt nun den flachen Hauptnavigationslink `Partner` zu `/partner`. Maschinenpark bleibt erhalten, es wurde kein Dropdown eingefuehrt.

## 12. Footer

Der Footer rendert Navigation aus `siteConfig.navigation` und enthaelt damit automatisch `/partner`, ohne neue doppelte Linkgruppe.

## 13. Externe Links

Es wurde kein externer Link gerendert, weil in der Migrationsmatrix keine bestaetigte externe URL fuer Forstservice Wollbrink dokumentiert ist. Die externe URL bleibt pruefpflichtig.

## 14. Leistungsbezug

Die Seite verlinkt nur auf bestehende Service-Slugs aus `src/content/services.ts`: Beratung, Baumpflege und Faellungen, Brennholz, Hackschnitzel sowie Boden- und Erdarbeiten. Die Datenquelle validiert unbekannte Service-Slugs beim Import.

## 15. Metadaten

`/partner` nutzt individuellen Title `Partner`, eine sachliche Description und den Canonical-Link aus der bestehenden Layout-Logik. Es gibt keine Keyword-Meta-Tags.

## 16. Responsive

Geprueft wurden 375 px, 768 px, 1024 px und 1440 px per Headless-Chrome-Auswertung der gebauten Seite. Ergebnis: kein horizontaler Ueberlauf, genau ein `h1`, Header-Link und Footer vorhanden, 3 lokale Bilder, 13 Feature-Karten sichtbar und keine Karten oder CTA-Flaechen ausserhalb des Viewports.

## 17. Accessibility

Die Seite hat genau ein `h1`, danach logische `h2`/`h3`-Ebenen. Zusammenarbeitsbereiche und RAL-GZ-Angaben sind echte Listen. Bilder haben informative Alt-Texte, Links sind verstaendlich und Fokuszustaende bleiben global sichtbar.

## 18. Technische Pruefungen

Ausgefuehrt:

- `npm run check`: erfolgreich, keine Errors, Warnings oder Hints.
- `npm run build`: erfolgreich, 18 Seiten gebaut, inklusive `/partner/`.
- `npm run check:placeholders`: erfolgreich, nur die bekannten Rechtsseiten-Platzhalter in Impressum und Datenschutz.
- `npm run check:release`: erwartungsgemaess blockiert, ausschliesslich wegen der bekannten Rechtsseiten-Platzhalter.

## 19. Manuelle HTML-Pruefungen

`dist/partner/index.html` wurde geprueft auf genau ein `h1`, Ueberschriftenhierarchie, Forstservice Wollbrink, RAL-GZ-Angaben, leere Links, leere Alt-Attribute, `undefined`/`null`, Demo-Inhalte, Lorem ipsum, externe Bilder, externe Fonts, Client-Skripte, Links zu `/leistungen` und `/kontakt`, gueltige Service-Links, Metadaten, Header-Link, aktiven Zustand und Footer-Link. Ergebnis: keine Auffaelligkeiten; es werden keine geratenen externen Partnerlinks gerendert.

## 20. Pruefbeduerftige Aussagen

Pruefpflichtig bleiben aktuelle Partnerbeziehung, RAL-GZ 224/1 Holzernte, RAL-GZ 224/2 Holzruecken, externe URL, Logo-/Bildfreigabe und finale Textfreigabe.

## 21. Annahmen

- Die Migrationsmatrix ist die verbindliche Inhaltsgrundlage.
- `/kontakt` bleibt als geplante Zielroute fuer CTAs verlinkt, obwohl die Kontaktseite noch nicht umgesetzt ist.
- Keine externe URL wird geraten.

## 22. Grenzen

Nicht umgesetzt wurden Karriere, Kontaktseite, Rechtsfreigabe, echte Logos, externe Bilder, externe Partnerlinks, neue Dependencies, CMS, Page Builder, Section Registry, Dropdown-Navigation oder Client-JavaScript.

## 23. Naechste Implementierungsaufgabe

Die Unterseite `/karriere` mit Stellenbeschreibung, Ausbildungsinformationen und Bewerbungs-CTA umsetzen.
