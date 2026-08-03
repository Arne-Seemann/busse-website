# Architektur

## Website-Frontend

Astro ist das Framework fuer das oeffentliche Website-Frontend. Seiten, Layouts und Komponenten werden standardmaessig als Astro-Dateien umgesetzt. TypeScript wird im Strict Mode verwendet.

## Trennung der Verantwortlichkeiten

Das Projekt trennt Komponenten, Inhalte, Schemas, Hilfslogik und Typen:

- Komponenten liegen in `src/components/`.
- Seiten liegen in `src/pages/`.
- Layouts liegen in `src/layouts/`.
- Strukturierte Inhalte liegen in `src/content/`.
- Validierungs- und Inhalts-Schemas liegen in `src/schemas/`.
- Wiederverwendbare Hilfslogik liegt in `src/lib/`.
- Gemeinsame TypeScript-Typen liegen in `src/types/`.
- Globale Styles liegen in `src/styles/`.

Inhalte sollen nicht unnoetig in Komponenten fest eingebaut werden. Komponenten erhalten Daten ueber Props, Slots oder spaeter ueber strukturierte Content-Quellen.

## Rendering

Statisches Rendering ist der Standard. Die Website soll schnell, robust und gut previewbar bleiben. Dynamische Funktionalitaet wird nur dort ergaenzt, wo sie fachlich notwendig ist.

## Progressive Erweiterung

Interaktivitaet wird progressiv hinzugefuegt. Astro-Komponenten bleiben die Standardloesung. React, Vue, Svelte oder andere Client-Frameworks werden nur eingesetzt, wenn echte clientseitige Interaktivitaet erforderlich ist.

## Erweiterbarkeit durch Site Operations und Agenten

Die Architektur bereitet spaetere Site Operations vor. Dafuer muessen Inhalte strukturiert, Dateien deterministisch abgelegt, IDs stabil gehalten und Aenderungen klein nachvollziehbar bleiben. Das spaetere Agentensystem soll darauf aufbauen, ist aber nicht Teil des aktuellen Implementierungsumfangs.

## Blueprint-Ebenen

Das Repository unterscheidet zwischen generischen UI-Primitives, wiederverwendbaren Blocks, projektspezifischen Inhalten und Konfiguration sowie der Blueprint-Demoseite.

Generische UI-Primitives liegen in `src/components/ui/` und bleiben branchenneutral. Wiederverwendbare Blocks koennen spaeter in `src/components/blocks/` entstehen, wenn sich Inhaltsmuster tatsaechlich wiederholen. Projektspezifische Inhalte, Medien, Unternehmensdaten und SEO-Konfiguration gehoeren nicht in generische UI-Komponenten. Die Blueprint-Demoseite in `src/pages/index.astro` zeigt eine gueltige Zusammensetzung, ist aber kein unveraenderliches Template.

## Konfigurations- und Schemaebene

Globale Website- und Unternehmensdaten liegen in `src/config/site.ts` und werden beim Import ueber `src/schemas/site-config.ts` validiert. Schemas definieren die erlaubte Datenform; konkrete Konfigurationswerte bleiben davon getrennt. Globale Konfiguration ist oeffentlich und darf keine Geheimnisse enthalten.

## Layout-Komponenten als Konfigurationsverbraucher

Wiederkehrende Seitenbereiche wie Header und Footer liegen in `src/components/layout/`. Der aktuelle Header rendert Marke, Hauptnavigation und Standard-CTA aus der validierten globalen Konfiguration. Der aktuelle Footer rendert Marke, Beschreibung, Footer-Navigation, Kontaktinformationen und optionale Adressdaten aus derselben Konfiguration. Die Darstellung bleibt damit von der Datenquelle getrennt: globale Daten werden in `src/config/site.ts` gepflegt und ueber `src/schemas/site-config.ts` validiert, waehrend Layout-Komponenten nur semantisches Markup und responsive Darstellung verantworten.

## Section-Architektur

Das Blueprint unterscheidet ab dieser Iteration drei Komponentenebenen:

- Primitives sind kleine, wiederverwendbare Bausteine ohne vollstaendige Seitenfunktion, zum Beispiel `Heading`, `Button`, `ButtonLink` und `Card`.
- Layout-Komponenten organisieren den globalen oder strukturellen Seitenrahmen, zum Beispiel `Layout`, `Header`, `Footer`, `Container` und die generische `Section`.
- Sections sind vollstaendige, kombinierbare Seitenabschnitte mit klarer inhaltlicher Aufgabe, zum Beispiel `Hero`, spaeter `FeatureGrid`, `ImageText`, `Process`, `FAQ` oder `ContactCta`.

Sections duerfen Primitives und Layout-Komponenten zusammensetzen. Primitives importieren keine Sections. Globale Layout-Komponenten duerfen keine projektspezifischen Sections voraussetzen.

Sections liegen unter `src/components/sections/`. Sie erhalten redaktionelle Inhalte ueber Props oder Slots, kapseln ihr responsives Layout und verwenden die vorhandenen Design-Tokens. Sie enthalten keine branchenspezifischen Texte, keine erfundenen Kundendaten und standardmaessig kein Client-JavaScript.

Die gemeinsame Variantensprache fuer Sections lautet:

- `tone`: `default`, `muted`, `accent`, `dark`
- `spacing`: `compact`, `default`, `large`

Aeltere `Section`-Props wie `background="primary"` und `spacing="md"` bleiben fuer bestehende Aufrufe rueckwaertskompatibel, neue Sections sollen aber die gemeinsame Sprache verwenden.

## Technische SEO- und Release-Basis

Technische Metadaten werden zentral im Layout gerendert. `src/config/site.ts` ist die Single Source of Truth fuer Site-URL, Default-Description, Title-Template, Theme-Color und Default-OG-Bild; `src/schemas/site-config.ts` validiert diese oeffentlichen Werte. `astro.config.mjs` importiert dieselbe Site-URL, damit Canonicals und statische Endpunkte konsistent bleiben.

Sitemap, robots.txt und Web-App-Manifest werden als statische Astro-Endpunkte unter `src/pages/` erzeugt. Die Sitemap importiert die Service-Daten und enthaelt nur indexierbare fachliche Zielrouten. Rechtsseiten mit noindex und die 404-Seite werden nicht aufgenommen.

Strukturierte Daten werden als globales LocalBusiness-JSON-LD im Layout ausgegeben und duerfen nur bestaetigte zentrale Daten verwenden. Spezifische Schemas wie FAQ, JobPosting, Review, Service oder Breadcrumb werden nicht ohne belegten Bedarf ergaenzt.
## Blueprint-Metadaten und Site-Konfiguration

Blueprint-interne Metadaten liegen getrennt von der oeffentlichen Website-Konfiguration in `src/config/blueprint-metadata.ts`. Diese Datei beschreibt interne Marker, erwartete Template-Dateien und erlaubte Initialisierungsziele. Sie ist keine kundenseitige Konfiguration.

`src/config/site.ts` bleibt die laufende oeffentliche Site-Konfiguration. Sie enthaelt keine internen Blueprint-Regeln, sondern nur Werte, die fuer Rendering, SEO, Header, Footer, Kontakt, optionales Business-Profil und vorhandene Feature-Flags benoetigt werden.

Structured Data ist optional. Das Layout rendert JSON-LD nur, wenn `siteConfig.business.profile.structuredData.enabled` gesetzt ist. Ein lokaler Betrieb, eine physische Adresse, ein Notdienst und eine hervorgehobene Telefonnummer sind keine universellen Architekturannahmen.
