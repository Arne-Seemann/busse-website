# Blueprint-Extraction-Report fuer Baumpflege Busse

Datum: 2026-07-29  
Status: Audit und Migrationsplan, keine Implementierung

## 0. Ausgangslage und Scope

Dieser Report bewertet die aktuelle Baumpflege-Busse-Website daraufhin, welche Bestandteile in einen generischen Astro-Blueprint zurueckgefuehrt werden sollten. Ziel ist ausschliesslich eine belastbare Extraction-Planung. Es wurden keine Dateien in einen Blueprint kopiert, keine Komponenten verschoben, keine produktive Logik veraendert und keine neuen Features implementiert.

Gelesene Grundlage:

- `AGENTS.md`
- `design_principals.md` als vorhandene Projektdesign-Datei. Eine Datei `design-principles.md` wurde im Workspace nicht gefunden.
- `README.md`
- `docs/project-plan.md`
- `docs/content-migration.md`
- `docs/00-project-overview.md` bis `docs/07-agent-readiness.md`
- `docs/initialization.md`
- `docs/implementation/001-*.md` bis `docs/implementation/042-*.md`
- `package.json`
- `astro.config.mjs`
- Dateien unter `src/`
- relevante Dateien unter `scripts/`
- relevante Dateien unter `public/`

Der bestehende Arbeitsbaum enthielt bereits zahlreiche Aenderungen aus vorherigen Aufgaben. Dieser Audit bewertet den Ist-Zustand des Workspace und beschraenkt die eigene Aenderung auf diese Report-Datei.

## 1. Projektinventar

### Architektur

| Bereich | Aktueller Stand | Blueprint-Potenzial | Kategorie |
|---|---|---:|---|
| Astro Layout | `src/layouts/Layout.astro` kapselt HTML-Rahmen, SEO, Favicons, Manifest, JSON-LD, Header/Footer und Motion-Script. | Hoch, aber Structured Data und einige Defaults muessen konfigurierbar werden. | B |
| Routing | Statische Seiten plus dynamische Leistungsdetailseiten unter `/leistungen/[slug]`. | Hoch fuer Dienstleistungs-Websites, Routen sollten ueber Registry oder Content-Metadaten steuerbar werden. | B |
| Content-Architektur | Strukturierte TypeScript-Dateien fuer Services, Karriere, Maschinen, Partner, Qualifikationen und Site-Konfiguration. | Sehr hoch als Vorstufe fuer KI-CMS und spaetere Schemas. | B/C |
| Konfigurationsstruktur | `src/config/site.ts` plus `src/schemas/site-config.ts`. | Kernbestandteil des Blueprints. | A/B |
| Zod-Schemas | Site-Config und Projektinitialisierung sind validiert. Content-Dateien nutzen TypeScript-Typen und teils Laufzeitpruefungen. | Schema-Mechanik direkt uebernehmbar, Content-Schemas ausbauen. | B |
| SEO-Infrastruktur | Meta, Canonical, Robots, OG/Twitter, Sitemap, Robots, Manifest, OG-Asset. | Stark wiederverwendbar, muss branchenspezifische Annahmen auslagern. | B |
| Formulararchitektur | ContactForm und ApplicationForm sind produktionsnah, aber ohne Backend bewusst deaktiviert. | Optionales Modul mit gemeinsamer Form-Basis. | C |
| Bildplatzhalter | Deterministische Asset-Struktur in `public/images/*`; viele kundenspezifische SVG/PNG-Platzhalter. | Struktur als Blueprint nutzbar, konkrete Assets nicht. | B/D |
| Release-Checks | Placeholder- und Release-Checks mit legalen Blockern und Asset-/SEO-Pruefungen. | Sehr wichtig fuer Blueprint, aber Konfiguration statt harter Projektwerte erforderlich. | B |
| Initialisierung | `scripts/init-project.mjs` validiert Eingaben, schreibt erlaubte Ziele und fuehrt Folgechecks aus. | P0-Baustein fuer Blueprint und KI-CMS-Vorstufe. | B |
| Dokumentationsstruktur | Architektur-, Komponenten-, Content-, Agenten-, Workflow- und Implementierungsdokumente vorhanden. | Gute Blueprint-Basis, Implementierungslogs bleiben kundenspezifisch. | A/B/D |

### UI-Komponenten

| Komponente | Speicherort | Bewertung | Kategorie |
|---|---|---|---|
| Container | `src/components/ui/Container.astro` | Kleine generische Layout-Primitive mit typisierten Groessen. | A |
| Section | `src/components/ui/Section.astro` | Wiederverwendbare Section mit Varianten und Spacing. | A |
| Heading | `src/components/ui/Heading.astro` | Generische Heading-Hierarchie. | A |
| Button / ButtonLink | `src/components/ui/Button*.astro` | Gute Variantenbasis inklusive Dark-Surface-Polish, sollte als Blueprint-Primitive uebernommen werden. | A/B |
| Card | `src/components/ui/Card.astro` | Generische Card mit klickbarer Full-Card-Mechanik und Motion Hooks. | A/B |
| Hero | `src/components/sections/Hero.astro` | Generisch genug, aber Copy/CTA-Verbraucher bleiben projektbezogen. | B |
| FeatureGrid | `src/components/sections/FeatureGrid.astro` | Generischer Grid-Block mit voll klickbaren Cards. | A/B |
| ImageText | `src/components/sections/ImageText.astro` | Wiederverwendbares Bild/Text-Pattern. | A/B |
| CTA-Flaechen | In Seiten und Komponenten, teilweise als `site-cta-panel` | Mechanik uebernehmen, CTA-Inhalte und Flaechenlogik zentralisieren. | B |
| Header | `src/components/layout/Header.astro` | Generisch im Aufbau, aber Notdienst-/Telefongewichtung ist kundenspezifisch. | B/C |
| Footer | `src/components/layout/Footer.astro` | Grundstruktur wiederverwendbar, Footer-Inhalte und Legal-Status konfigurierbar machen. | B |
| Formularfelder | In `ContactForm.astro` und `ApplicationForm.astro` lokal. | Form-Styles und A11y-Patterns extrahierbar, keine Form-Engine bauen. | C |
| Interaktive Karten | Card und FeatureGrid | Mechanik ist blueprintreif: Full-card Link, Focus, Hover, Pfeil. | A/B |
| Motion-/Reveal-Utilities | `src/scripts/motion.ts`, `src/styles/global.css`, Tokens | Generisch, aber als optional abschaltbares Modul fuehren. | C |

### Designsystem

| Bereich | Aktueller Stand | Blueprint-Bewertung | Kategorie |
|---|---|---|---|
| Tokens | `src/styles/tokens.css` mit Farben, Spacing, Radius, Schatten, Motion. | Mechanik und Struktur uebernehmen, konkrete Palette als Theme behandeln. | B |
| Spacing | Section- und Container-Rhythmus konsistent dokumentiert und umgesetzt. | Gute generische Regelbasis. | A/B |
| Typografie | Ruhige Hierarchie, keine neue Skala je Seite. | Mechanik uebernehmen, konkrete Font-/Groessenwerte thematisieren. | B |
| Farben | Naturgruene, helle Flaechen und ruhige Kontraste fuer Baumpflege Busse. | Als Theme, nicht als Blueprint-Default erzwingen. | D |
| Schatten/Radien | Dezent und konsistent. | Als Default-Tokens uebernehmbar. | B |
| Transitions | 160-200 ms fuer Interaktion, ca. 520 ms Reveal. | Blueprintreif. | A/B |
| Breakpoints | Responsive Layouts ueber CSS Grid/Flex und Container. | Uebernehmbar. | A |
| Dark-Surface-Varianten | Buttons und CTA-Kontraste wurden vereinheitlicht. | Wichtiger Blueprint-Mechanismus. | A |
| Focus/Hover | Sichtbare Focus-States, Card-Hover, Pfeilbewegung. | Blueprintreif. | A |
| Reduced Motion | `prefers-reduced-motion` deaktiviert Reveal und Moves. | Blueprintreif. | A |

### Content

| Content-Bereich | Speicherort | Bewertung | Kategorie |
|---|---|---|---|
| Site Config | `src/config/site.ts` | Zentrale Projektwerte, ideal fuer Initialisierung und CMS. | B |
| Navigation | In `siteConfig.navigation` | Generisch, aber um Route Registry ergaenzen. | B |
| Services | `src/content/services.ts` | Bestes strukturiertes Modell fuer ersten KI-CMS-Slice. | B |
| Karriere | `src/content/careers.ts` | Optionales Modul mit sensiblen Bewerbungsannahmen. | C |
| Maschinenpark | `src/content/machinery.ts` | Optionales Branchen-/Ausstattungsmodul. | C/D |
| Partner | `src/content/partners.ts` | Optionales Partner-/Kooperationsmodul. | C |
| Qualifikationen | `src/content/qualifications.ts` | Optionales Vertrauens-/Nachweismodul. | C/D |
| Kontakt | `src/pages/kontakt.astro`, `ContactForm`, `siteConfig.contact` | Kernseite plus optional deaktiviertes Formular. | B/C |
| SEO-Metadaten | Site config und Seitenprops | Mechanik wiederverwendbar, Seitenwerte contentgetrieben machen. | B |
| Strukturierte Daten | Layout JSON-LD | Optionales LocalBusiness-Modul, Typen konfigurierbar. | C |

### Tooling

| Tool | Speicherort | Bewertung | Kategorie |
|---|---|---|---|
| Placeholder-Checker | `scripts/check-placeholders.mjs` | Wichtig, aber harte Baumpflege-URL/Asset-Regeln generalisieren. | B |
| Release-Checker | Script-Alias `check:release` | Legal-Blocker-Konzept wichtig, konkrete Regeln konfigurierbar. | B |
| Initialisierung | `scripts/init-project.mjs` | Sehr wertvoll, muss Blueprint-Metadaten externalisieren. | B |
| Build-/Check-Workflow | `package.json` | Direkt uebernehmbar. | A |
| Content-Validierung | Teilweise in Content-Dateien und Schemas | Ausbauen zu einheitlicher Schema-Schicht. | B |
| Sitemap | `src/pages/sitemap.xml.ts` | Mechanik gut, Routen nicht hart codieren. | B |
| robots.txt | `src/pages/robots.txt.ts` | Direkt nutzbare Mechanik. | A |
| Manifest | `src/pages/site.webmanifest.ts` | Mechanik gut, Icons konfigurierbar. | B |
| 404 | `src/pages/404.astro` | Pattern nutzbar, Texte projektbezogen. | B |
| Favicons/OG | `public/*`, `public/images/seo/*` | Struktur nutzbar, Assets kundenspezifisch. | D |

## 2. Klassifizierung A bis E

### A. Direkt in den Blueprint uebernehmen

| Bestandteil | Begruendung |
|---|---|
| `Container.astro` | Vollstaendig generische Breitenprimitive mit klarer API. |
| `Section.astro` | Generische Section-Varianten und Spacing-API. |
| `Heading.astro` | Wiederverwendbare typografische Hierarchie. |
| Button-Basiskomponenten | Varianten, Groessen, Link/Button-Trennung und Accessibility sind generisch. |
| Focus-State-Mechanik | Sichtbare, nicht rein farbliche Orientierung ist blueprintreif. |
| Reduced-Motion-Regeln | Barrierearme Default-Mechanik ohne Projektspezifik. |
| Robots-Endpunkt | Config-getrieben und generisch. |
| `package.json` Script-Set als Konzept | Check, Build, Placeholder, Release und Init bilden sinnvolle Standardpipeline. |

### B. Mit kleiner Generalisierung uebernehmen

| Bestandteil | Erforderliche Generalisierung |
|---|---|
| `Layout.astro` | Structured-Data-Typ, `areaServed`, Logo und optionale Business-Felder konfigurierbar machen. |
| `Header.astro` | Notdienst-Label, Telefongewichtung und CTA als optionale Header-Slots oder Config-Felder. |
| `Footer.astro` | Footer-Spalten, Legal-Status, Businessdaten und Links konfigurieren. |
| `Hero.astro` | Motion/Surface-Defaults dokumentieren, optional pro Projekt abschaltbar machen. |
| `FeatureGrid.astro` | Textlabels und Linkdarstellung generisch halten, Motion opt-out ergaenzen. |
| `ImageText.astro` | Direkt nutzbar, aber Bildratio/Spacing als dokumentierte Tokens fuehren. |
| `Card.astro` | Full-card-Link und Pfeil bleiben generisch, Motion-Hook sollte konfigurierbar sein. |
| `site-config` Schema | Branchenneutrale optionale Felder fuer Business, Header, Footer, Structured Data. |
| `services.ts` Modell | Route-Basis, Kategorien und Detailsection-Labels generalisieren. |
| `sitemap.xml.ts` | Statische Routen aus Navigation/Page Registry ableiten. |
| `site.webmanifest.ts` | Iconpfade, Maskable-Icons und Theme-Farbe config-getrieben halten. |
| `check-placeholders.mjs` | Kundenspezifische Regeln externalisieren. |
| `init-project.mjs` | Blueprint-Metadaten und Demo-Marker nicht hart codieren. |

### C. Als optionales Blueprint-Modul uebernehmen

| Modul | Warum optional |
|---|---|
| Kontaktformular | Viele Projekte brauchen es, aber Backend, Datenschutz, Spam und Versand sind projektspezifisch. |
| Bewerbungsformular | Wertvoll fuer Arbeitgeberseiten, aber nicht fuer jedes Projekt und datenschutzsensibel. |
| Karrierebereich | Optionales Recruiting-Modul ohne erfundene Stellen. |
| Maschinenpark | Sinnvoll fuer Handwerk/Betriebe mit Ausruestung, nicht generisch fuer alle Websites. |
| Partnerseite | Optionales Kooperationsmodul. |
| Qualifikationen/Nachweise | Optionales Vertrauensmodul. |
| LocalBusiness JSON-LD | Fuer lokale Unternehmen wichtig, aber Typ und Felder variieren. |
| Motion/Reveal | Qualitaetsmerkmal, aber aus Performance- und A11y-Gruenden abschaltbar halten. |
| Rechtliche Platzhalterseiten | Als Setup-Modul mit klaren Release-Blockern, nicht als fertiger Inhalt. |

### D. Nur als Referenz dokumentieren

| Bestandteil | Begruendung |
|---|---|
| Konkrete Baumpflege-Busse-Seitenkompositionen | Gute Beispiele fuer ruhige B2B-/Handwerksseiten, aber inhaltlich stark kundenspezifisch. |
| Maschinen-, Partner- und Qualifikationsdaten | Als Datenmodell-Beispiele wertvoll, Inhalte nicht generisch. |
| Designrichtung Natur/Regionalitaet | Als Branchen-Theme referenzieren, nicht als Blueprint-Default. |
| Platzhalterbilder und SVG-Assets | Struktur und Benennung sind nutzbar, konkrete Motive bleiben Kundenprojekt. |
| Implementierungslogs 022-042 | Wertvolle Historie fuer Entscheidungen, aber nicht als Blueprint-Handbuch uebernehmen. |

### E. Nicht uebernehmen

| Bestandteil | Begruendung |
|---|---|
| Firmenname, Personendaten, Adresse, Telefonnummer, E-Mail | Ausschliesslich Kundendaten. |
| Rechtstexte oder Platzhalter als produktive Inhalte | Rechtlich nicht freigegeben und bewusst blockierend. |
| Forstservice-Wollbrink-Inhalte | Konkrete Partnerbeziehung. |
| RAL-/Qualifikationsdetails | Kundenspezifische Nachweise. |
| Sturmschaden-/24h-Notdienst als globaler Default | Branchenspezifische Betriebsannahme. |
| Konkrete Maschinenlisten | Betriebsinventar, nicht Blueprint-Standard. |

## 3. Technische Kopplungen

| Datei | Aktuelle Kopplung | Empfohlene Generalisierung | Zielort im Blueprint |
|---|---|---|---|
| `src/config/site.ts` | Baumpflege Busse, Tristan Busse, Porta Westfalica, Telefon, E-Mail, Domain. | Als initialisierbare Kundendaten belassen und streng schematisieren. | `src/config/site.ts` + `src/schemas/site-config.ts` |
| `src/layouts/Layout.astro` | JSON-LD nutzt `LocalBusiness`, feste Gebietsbeschreibung und Logo-/URL-Annahmen. | Structured-Data-Modul mit Typ, `areaServed`, Logo, Socials und optionalen Feldern. | `src/lib/seo/structured-data.ts` oder Layout-Helper |
| `src/components/layout/Header.astro` | Telefonblock und Label `24h-Notdienst` passen nicht zu jedem Projekt. | Header-Konfiguration fuer Kontaktart, Label, CTA-Sichtbarkeit und Priority. | `siteConfig.header` |
| `src/components/layout/Footer.astro` | Footer-Informationen leiten sich aus konkreter Betriebsdarstellung ab. | Footer-Spalten und Legal-Links konfigurierbar, Pflichtlinks validieren. | `siteConfig.footer` |
| `src/pages/sitemap.xml.ts` | Statische Routenliste inklusive Baumpflege-spezifischer Seiten. | Route Registry aus Navigation, Modulen und Content-Slugs. | `src/config/routes.ts` |
| `src/pages/site.webmanifest.ts` | Iconpfade und Theme-Asset-Struktur fest. | Manifest-Asset-Konfiguration mit Defaults und Checks. | `siteConfig.seo.assets` |
| `scripts/check-placeholders.mjs` | Erwartet Baumpflege-Domain und konkreten OG-Pfad. | Regeln aus Blueprint-Config, Projektprofil oder Init-Metadaten laden. | `scripts/config/placeholders.*` |
| `scripts/init-project.mjs` | `blueprintPackageName`, Demo-Namen, Demo-Mail und Demo-Telefon hart codiert. | Blueprint-Metadaten und Marker zentral definieren. | `scripts/init-project.mjs` + Config-Datei |
| `src/schemas/project-initialization.ts` | Blockiert konkrete Blueprint- und Demo-Werte. | Blocklist ueber Blueprint-Metadaten erweitern, kundenspezifische Beispiele austauschbar machen. | `src/schemas/project-initialization.ts` |
| `src/content/services.ts` | Baumpflege-spezifische Slugs, Kategorien, Texte und Relationen. | Daten bleiben projektspezifisch, Modell und Validierung extrahieren. | `src/content/services.ts` Template + Schema |
| `src/components/services/ServiceContent.astro` | Labels und einzelne Sonderhinweise sind auf Leistungsdetailseiten dieses Projekts zugeschnitten. | Labels und Hinweise aus Service-Daten oder Modul-Config ableiten, keine Slug-Sonderfaelle. | Service-Modul |
| `src/components/forms/ContactForm.astro` | Service-Auswahl und Hilfetexte sind auf Baumpflege-Anfragen ausgerichtet. | Felder, Hilfetexte und Optionen per Form-Config. | Forms-Modul |
| `src/components/forms/ApplicationForm.astro` | Karriereoptionen und Upload-Hinweise sind projektspezifisch. | Optionales Recruiting-Formular mit Backend-Adapter-Konzept. | Careers/Form-Modul |
| `src/content/careers.ts` | Stellenstatus, Taetigkeitsfelder und Auswahlwerte fuer diesen Betrieb. | Content-Datei bleibt CMS-editierbar, Statusmodell generisch. | Careers-Modul |
| `src/content/machinery.ts` | Maschinen und Kategorien sind Betriebsinventar. | Optionales Equipment-Modell mit generischen Kategorienamen pro Projekt. | Machinery-Modul |
| `src/content/partners.ts` | Konkreter Partner Forstservice Wollbrink. | Optionales Partner-Modell ohne Beispielbeziehungen als Default. | Partners-Modul |
| `src/content/qualifications.ts` | Konkrete Nachweise und Prueferrollen. | Optionales Credentials-Modell. | Trust/Credentials-Modul |
| `public/favicon.svg` | Icon und Label beziehen sich auf Baumpflege Busse. | Asset-Generator oder austauschbare Default-Assets. | `public/` Template + Init |
| `public/images/**` | Motive, Dateinamen und Alt-Kontext fuer Baumpflege. | Nur Ordnerstruktur und Placeholder-Konzept uebernehmen. | Asset Blueprint |

## 4. Komponenten-Audit

| Komponente | Zweck | Wiederverwendbarkeit | Projektspezifische Abhaengigkeiten | Accessibility | Responsive | Generalisierung | Empfehlung |
|---|---|---|---|---|---|---|---|
| Header | Globale Navigation und Kontakt-CTA. | Hoch. | Notdienst-/Telefongewichtung. | Semantische Navigation und aktive Links vorhanden. | Mobile Navigation/Umbruch pruefen je Theme. | Header-Config fuer CTA, Kontaktlabel, optionale Kontaktzeile. | B, P1 |
| Footer | Abschluss, Kontakt, Legal Links. | Hoch. | Businessdaten und Legal-Status. | Links semantisch. | Ruhige Spaltenstruktur. | Footer-Blocks und Legal-Requirement validieren. | B, P1 |
| Hero | Wiederverwendbarer Seitenauftakt. | Hoch. | Keine harten Kundendaten in Komponente, Inhalte per Props. | Buttons/Alttexte ueber Props. | Grid faellt sauber einspaltig. | Motion opt-out und Bildratio dokumentieren. | B, P1 |
| CTA | Abschlussaufforderungen und dunkle Panels. | Hoch. | CTA-Copy kommt teils aus Seiten. | Dark Buttons mit Kontrast. | Container-basierte Panels. | Zentralen CTA-Block oder Pattern dokumentieren. | B, P1 |
| Card | Generische Kartenflaeche. | Sehr hoch. | Keine inhaltliche Kopplung. | Full-card Link ohne verschachtelte Links, Focus sichtbar. | Grid-abhaengig stabil. | Motion/Arrow konfigurierbar machen. | A/B, P0 |
| Voll klickbare Cards | Navigation ueber gesamte Karte. | Sehr hoch. | Keine. | Tastatur/focusfaehig als Anker. | Muss Text/Pfeil nicht verdraengen. | Als Standard fuer Single-Destination-Cards definieren. | A, P0 |
| Section | Flaechen-/Abstandsprimitive. | Sehr hoch. | Keine. | Semantische Tags koennen gesteuert werden. | Spacing Tokens. | Dokumentierte Varianten begrenzen. | A, P0 |
| ImageText | Bild/Text-Abwechslung. | Hoch. | Inhalte per Props. | Alttexte erforderlich. | Positionswechsel responsive. | Asset-Ratio und CTA-Varianten dokumentieren. | B, P1 |
| FeatureGrid | Kartenraster fuer Features/Links. | Hoch. | Labels aus Daten. | Linkkarten nutzbar. | Spaltenoptionen. | Kategorie-/Stagger-Defaults konfigurierbar. | B, P1 |
| ContactForm | Kontaktanfrage ohne Backend. | Mittel bis hoch optional. | Serviceauswahl und Copy. | Labels, fieldset, disabled State vorhanden. | Einspaltig mobil. | Gemeinsame Form-Styles, Backend-Adapter, Spam-Konzept. | C, P2 |
| ApplicationForm | Direktbewerbung mit Uploadfeldern ohne Backend. | Optional. | Karriere-Content, Datenschutzsensibilitaet. | Labels, Hilfetexte, Disabled State. | Uploadfelder mobil bedienbar. | Backend/Storage/Privacy Modul, keine Default-Aktivierung. | C, P2 |
| Layout | Seitenrahmen, SEO, Assets, Motion. | Hoch. | LocalBusiness-Annahmen. | HTML lang und Meta-Infos. | Nicht layoutkritisch. | SEO/Structured-Data-Helper auslagern. | B, P0 |
| Motion Utilities | Reveal, Stagger, Hover-Klassen. | Hoch optional. | Keine inhaltliche Kopplung. | Reduced Motion vorhanden. | Viewport-unabhaengig. | Global deaktivierbarer Motion-Schalter. | C, P2 |
| QualificationsList | Nachweise gruppiert. | Optional. | Konkrete Kategorien. | Listenstruktur ruhig. | Kompakt responsive. | Kategorie-Schema und Labels konfigurieren. | C/D, P3 |
| MachineryGrid | Maschinenhierarchie. | Optional. | Kategorien und Daten stark branchenspezifisch. | Karten/Listen semantisch. | Unterschiedliche Darstellungen fuer gross/klein. | Equipment-Modul abstrahieren. | C/D, P3 |
| ServiceContent | Detailseitenrenderer fuer Leistungen. | Hoch fuer Service-Websites. | Labels und einzelne Sonderhinweise. | Abschnittsstruktur gut. | Einheitlich ueber Detailseiten. | Section-Typen und Labels in Schema/Config. | B/C, P1 |

## 5. Designsystem-Audit

### Generische Designregeln fuer den Blueprint

- Container und Section-Rhythmus sollten als Kernmechanik uebernommen werden.
- Karten, die nur zu einer Zielseite fuehren, sollten als voll klickbare Ankerkarten ausgefuehrt werden.
- Dark-Surface-Buttons benoetigen eigene Kontrastregeln fuer Schrift, Border, Hover und Focus.
- Focus-Zustaende duerfen nie entfernt werden und sollten tokenisiert bleiben.
- Motion muss ueber `opacity` und `transform` laufen, per IntersectionObserver starten und `prefers-reduced-motion` respektieren.
- Button-, Card- und Navigations-Hover sollten bei 150 bis 200 ms bleiben.
- Section-Padding und Grid-Abstaende sollten als kleine, dokumentierte Varianten modelliert werden.
- CTA-Panels vor dem Footer sollten containergebunden statt vollflaechig sein.

### Austauschbares Theme

- Konkrete Gruentoene, helle Naturflaechen und ruhige Naturbildsprache gehoeren in ein Kunden-Theme.
- Typografische Grundhierarchie kann bleiben, konkrete Gewichtung und Schriftwahl sollten themefaehig sein.
- Schatten, Radien und Containerbreiten koennen als Blueprint-Defaults dienen, muessen aber ueberschreibbar bleiben.

### Nur Kundenprojekt

- Natur- und Baumpflege-Bildmotive.
- Konkrete Placeholder-Illustrationen.
- Regionale, handwerkliche Tonalitaet als Baumpflege-Busse-Markenmerkmal.
- 24h-/Sturmschaden-Hervorhebung als Default.

## 6. Content-Modell-Audit

| Modell | Speicherort | Datenform | Validierung | Beziehungen | CMS-Eignung | Moegliche Editieroperationen | Risiken | Schutzmechanismen |
|---|---|---|---|---|---|---|---|---|
| Site Config | `src/config/site.ts` | Objekt mit Site, SEO, Business, Contact, Address, Navigation, CTA. | Zod via `siteConfigSchema`. | Layout, Header, Footer, SEO, Robots, Manifest. | Sehr hoch. | Kontaktdaten, Navigation, SEO-Defaults, CTA. | Rechtliche/Firmendaten falsch, URL inkonsistent. | Schema, Pflichtfelder, Domain-/Telefonformat, Preview, Freigabe. |
| Services | `src/content/services.ts` | Array typisierter Service-Objekte. | TypeScript plus Relationscheck. | Leistungsuebersicht, Detailseiten, Related Services, Sitemap, Forms. | Sehr hoch, bester erster Slice. | Beschreibung, Highlights, Abschnitte, Related Services, SEO. | Slug-Bruch, tote Related Links, falsche Leistungsversprechen. | Slug-Schutz, Relationvalidierung, Textdiff, Preview, Build. |
| Careers | `src/content/careers.ts` | Objekt/Arrays fuer Stellenprofil, Prozess, Optionen. | TypeScript. | Karriereseite, ApplicationForm. | Mittel bis hoch optional. | Status, Aufgaben, Profilpunkte, Auswahloptionen. | Falsche Stellenbehauptung, Datenschutzformulierungen. | Statusenum, No-promise-Regeln, Human Approval. |
| Machinery | `src/content/machinery.ts` | Array Maschinen mit Kategorie, Details, Services. | TypeScript plus Related-Service-Check. | Maschinenpark, Servicebezug. | Mittel optional. | Maschinenbeschreibung, technische Details, Kategorie, Featured. | Falsche technische Angaben, Inventar falsch. | Fachfreigabe, Relationvalidierung, numerische Felder pruefen. |
| Partners | `src/content/partners.ts` | Partnerdaten mit Beschreibungen und Nachweisen. | TypeScript. | Partnerseite, Startseitenkarten. | Mittel optional. | Partnertexte, Leistungen, Nachweise, Links. | Ungepruefte Partneraussagen. | Freigabestatus, Linkcheck, Review durch Betreiber. |
| Qualifications | `src/content/qualifications.ts` | Array Qualifikationen mit Kategorie. | TypeScript. | Ueber-uns, Vertrauen, Startseite. | Mittel optional. | Titel, Kategorie, Beschreibung, Verifizierungsflag. | Falsche Zertifikate/Nachweise. | Verifizierungsstatus, keine automatische Neuaufnahme ohne Beleg. |
| Navigation | `siteConfig.navigation` | Array Label/Href. | Zod URL/Pfad-Regeln. | Header, ggf. Sitemap. | Hoch. | Reihenfolge, Labels, Sichtbarkeit. | Tote Links, unklare IA. | Route Registry, Linkcheck, Preview. |
| CTA-Inhalte | `siteConfig.defaultCta` und Seitenprops. | Objekt/Props. | Teilweise Zod. | Seitenabschluss, Hero. | Hoch. | CTA-Text, Buttonlabel, Ziel. | Falsche Versprechen, tote Links. | Linkvalidierung, Copy-Review. |
| SEO | Site config und Seitenfrontmatter/Props. | Strings, Pfade. | Teilweise Zod. | Layout, Sitemap, OG. | Hoch. | Title, Description, Robots, OG. | Indexierung unfertiger Seiten, Duplicate Titles. | SEO-Checks, Legal-Blocker, Preview. |

## 7. Formulare

### Gemeinsam nutzbare Formularmechanik

- Semantisches `form` ohne Fake-Backend ist bereits korrekt fuer deaktivierte Zustaende.
- Labels, Hilfetexte, `aria-describedby`, `fieldset` und `legend` sind gute Blueprint-Patterns.
- Gemeinsame Klassen wie `form-shell`, Feldgruppen, Hinweise, Disabled-Submit und Focus-Styling sollten als Forms-Modul dokumentiert oder minimal extrahiert werden.
- Eine generische Form-Engine ist nicht erforderlich. Besser: kleine gemeinsame Styles und projektspezifische Formular-Komponenten.

### Konfigurierbare Felder

- Kontaktformular: Service-Optionen, bevorzugter Kontaktweg, optionale Standortabfrage, Nachrichtentext, Datenschutzlink.
- Bewerbungsformular: Interessensoptionen, Arbeitsmodelloptionen, Uploadfelder, Kontaktalternativen, Datenschutzlink.
- Pflichtfelder sollten im Schema oder in der Formular-Config abbildbar sein.

### Backend-Anforderungen

- Kein Formular darf im Blueprint ohne konfigurierten Backend-Adapter aktiv sein.
- Adapter braucht Servervalidierung, CSRF-/Spam-Schutz, Rate Limiting, Erfolg-/Fehlerzustaende und Logging ohne sensible Inhalte.
- Datei-Uploads brauchen gesicherte Speicherung, Virenscan/Content-Type-Pruefung, Groessenlimits, Zugriffskontrolle und Loeschkonzept.

### Datenschutzanforderungen

- Datenschutztexte nicht generieren oder als juristisch final markieren.
- Bewerbungsdaten sind besonders sensibel. Uploads duerfen erst mit Backend, Speicherort, Zweck, Zugriff und Loeschprozess aktiviert werden.
- Rechtsgrundlagen, Speicherfristen und Einwilligungstexte muessen menschlich freigegeben werden.

### Spam, Validierung, Status

- Clientvalidierung nur als UX, Servervalidierung verpflichtend.
- Honeypot oder Captcha/Turnstile optional als Adapter.
- Erfolgs- und Fehlerzustaende erst implementieren, wenn echte Uebermittlung existiert.
- Deaktivierte Formulare sollen klare alternative Kontaktwege anzeigen.

## 8. Motion und Interaktion

| Mechanik | Aktueller Stand | Blueprint-Empfehlung |
|---|---|---|
| Scroll Reveal | IntersectionObserver in `src/scripts/motion.ts`, einmaliges Einblenden. | Als optionales Modul uebernehmen. |
| Stagger | Karten innerhalb von Grids erhalten kleinen Versatz bis ca. 300 ms. | Default-Werte dokumentieren und per Klasse/Data-Attribut steuern. |
| Bilder | Fade plus minimaler Scale beim Reveal, Hover leichtes Scale. | Optional, nur `transform`/`opacity`. |
| CTA | Panels faden mit translateY ein, ohne Scale. | Generisch ueber `data-motion="cta"`. |
| Card Hover | Shadow, `translateY(-4px)`, Pfeilbewegung. | Standard fuer klickbare Single-Destination-Cards. |
| Navigation | Underline-Transition fuer aktive/hovernde Links. | Direkt uebernehmbar. |
| Buttons | Einheitliche kurze Transitions. | Direkt uebernehmbar. |
| Reduced Motion | Bewegungen/Reveals werden deaktiviert. | P0-Anforderung fuer Blueprint. |
| Performance | Keine Scroll-Events, keine Layout-Animationen. | Beibehalten, Modul abschaltbar machen. |

Motion sollte global ueber ein Feature-Flag deaktivierbar sein, zum Beispiel `siteConfig.features.motion = false` oder Build-Flag. Ohne JavaScript muessen Inhalte sichtbar bleiben oder per No-JS-Default robust gerendert werden.

## 9. Scripts und Qualitaetschecks

| Script/Workflow | Blueprint-Eignung | Erforderliche Anpassung |
|---|---|---|
| `npm run check` | Direkt. | Als Standardqualitaetscheck beibehalten. |
| `npm run build` | Direkt. | Build bleibt Pflicht vor Freigabe. |
| `npm run check:placeholders` | Hoch. | Projektwerte und rechtliche Placeholder-Regeln konfigurierbar machen. |
| `npm run check:release` | Hoch. | Release-Profile definieren: Draft, Preview, Production. |
| `npm run init:project` | Hoch. | Demo-Marker, erlaubte Schreibziele und Blueprint-Metadaten externalisieren. |
| SEO-Checks | Hoch. | Route Registry, OG-Pfade und Structured Data aus Config. |
| Legal Blocker | Hoch. | Pflichtseiten und `noindex`-Status pro Projektprofil definieren. |
| Asset Checks | Mittel bis hoch. | Erwartete Assets aus Manifest-/SEO-Config ableiten. |
| Content-Validierung | Ausbauen. | Content-Modelle auf Zod oder aehnliche Runtime-Schemas heben. |
| Sitemap | Hoch. | Statische Routen aus aktiven Modulen und Content ableiten. |

Neue Checks, die sich aus dem Kundenprojekt ableiten lassen:

- Linkvalidierung fuer interne `href` und Related-Service-Slugs.
- Pruefung, dass klickbare Cards keine verschachtelten Links enthalten.
- Pruefung fuer deaktivierte Formulare ohne `action` auf nicht existierende Endpunkte.
- Pruefung, dass Legal-Seiten mit Placeholder-Inhalten `noindex` behalten.
- Pruefung, dass kundenspezifische Demo-Marker nicht im Produktionsprofil verbleiben.

## 10. Dokumentations-Extraction

| Dokument | Einordnung | Empfehlung |
|---|---|---|
| `AGENTS.md` | Allgemein wiederverwendbar mit Projektabschnitten. | In Blueprint als Agentenstandard uebernehmen, Kundenregeln trennen. |
| `design_principals.md` | Kundenspezifische Designrichtung mit generischen Qualitaetsregeln. | In `docs/design-system.md` und Theme-Guideline aufspalten. |
| `README.md` | ProjektREADME mit Blueprint-Hinweisen. | Blueprint-README und KundenREADME getrennt fuehren. |
| `docs/project-plan.md` | Kundenspezifischer Plan. | Als Projektplan-Template referenzieren, nicht direkt uebernehmen. |
| `docs/content-migration.md` | Kundenspezifische Migration. | Als Migration-Template fuer Altseitenprojekte nutzen. |
| `docs/00-07` | Allgemeine Architektur- und Workflowbasis. | In Blueprint-Dokumentation konsolidieren. |
| `docs/initialization.md` | Sehr blueprintnah. | Als offizieller Init-Workflow uebernehmen und aktuell halten. |
| `docs/implementation/001-021` | Blueprint-Aufbauhistorie. | In Standards/ADRs verdichten. |
| `docs/implementation/022-042` | Kunden-/Polish-Historie. | Als Referenz fuer Patterns, nicht als Blueprint-Anleitung. |
| `docs/decisions` | Architekturentscheidungen. | ADR-Struktur beibehalten. |

Empfohlene Blueprint-Dokumentationsstruktur:

```text
docs/
  00-overview.md
  01-architecture.md
  02-project-structure.md
  03-design-system.md
  04-components.md
  05-content-models.md
  06-development-workflow.md
  07-agent-readiness.md
  08-modules.md
  09-release-readiness.md
  initialization.md
  content-migration-template.md
  decisions/
  implementation/
```

## 11. Moegliche Zielstruktur des Blueprints

```text
src/
  components/
    ui/
      Button.astro
      ButtonLink.astro
      Card.astro
      Container.astro
      Heading.astro
      Section.astro
    layout/
      Header.astro
      Footer.astro
    sections/
      Hero.astro
      FeatureGrid.astro
      ImageText.astro
      CtaPanel.astro
    forms/
      ContactForm.astro
      ApplicationForm.astro
      form-styles.css
    services/
      ServiceContent.astro
    modules/
      careers/
      machinery/
      partners/
      qualifications/
  config/
    site.ts
    routes.ts
    features.ts
  content/
    services.ts
    careers.ts
    machinery.ts
    partners.ts
    qualifications.ts
  schemas/
    site-config.ts
    project-initialization.ts
    services.ts
    forms.ts
  styles/
    tokens.css
    global.css
  scripts/
    motion.ts
  lib/
    seo/
      structured-data.ts
      routes.ts
    validation/
      links.ts
scripts/
  init-project.mjs
  check-placeholders.mjs
  check-release.mjs
  config/
public/
  images/
  favicon.svg
  site.webmanifest assets
modules/
  careers/
  forms/
  machinery/
  partners/
  qualifications/
```

Die bestehende Struktur ist bereits tragfaehig. Wichtig ist weniger eine neue Ordnerarchitektur als die Trennung zwischen Core, optionalen Modulen und kundenspezifischem Content.

## 12. Priorisierte Extraction-Liste

| Prioritaet | Bestandteil | Kategorie | Aufwand | Nutzen | Abhaengigkeiten | Empfohlener naechster Schritt |
|---|---|---|---|---|---|---|
| P0 | Site-Config-Schema und Initialisierungsworkflow | B | Mittel | Sehr hoch | `site.ts`, `site-config.ts`, `project-initialization.ts`, `init-project.mjs` | Blueprint-Metadaten und Demo-Marker externalisieren. |
| P0 | Core UI Primitives: Container, Section, Heading, Button, Card | A/B | Niedrig | Sehr hoch | Tokens, global CSS | Als Blueprint-Core uebernehmen und APIs einfrieren. |
| P0 | SEO/Layout-Grundlage | B | Mittel | Sehr hoch | Layout, siteConfig, sitemap, robots, manifest | Structured Data und Routes konfigurieren. |
| P0 | Placeholder-/Release-Checks | B | Mittel | Sehr hoch | Scripts, Legal Pages, Assets | Projektwerte aus Config statt Hardcoding. |
| P0 | Content-Validierungsstrategie fuer KI-CMS | B | Hoch | Sehr hoch | Services, Schemas, Linkchecks | Service-Schema als ersten Runtime-Schema-Prototyp bauen. |
| P1 | Hero, FeatureGrid, ImageText, CTA-Panel | B | Niedrig bis mittel | Hoch | UI Core, Tokens | Komponenten generalisieren und dokumentieren. |
| P1 | Voll klickbare Card-Mechanik | A/B | Niedrig | Hoch | Card, FeatureGrid, CSS | Als Accessibility-Standard definieren. |
| P1 | Header/Footer-Konfiguration | B | Mittel | Hoch | siteConfig, Navigation | Contact-/CTA-/Footer-Blocks konfigurierbar machen. |
| P1 | Service-Modul inklusive Detailseitenrenderer | B/C | Mittel | Hoch | Service Content, Dynamic Route | Routebase, Labels und Related-Logik generalisieren. |
| P1 | Designsystem-Tokens und Dark-Surface-Regeln | B | Mittel | Hoch | CSS Tokens, Buttons, CTAs | Themeable Tokens definieren. |
| P2 | Motion-Modul | C | Niedrig bis mittel | Mittel | global.css, motion.ts | Feature-Flag und No-JS-Strategie festlegen. |
| P2 | ContactForm-Modul | C | Mittel | Mittel | Forms CSS, siteConfig, Backend | Deaktivierten Default plus Adaptervertrag dokumentieren. |
| P2 | Careers/ApplicationForm-Modul | C | Hoch | Mittel | Datenschutz, Upload-Backend | Nur als deaktiviertes Modul mit Backend-Anforderungen. |
| P2 | Legal Placeholder-Modul | C | Mittel | Hoch | Release Checks | Legal-Statusmodell fuer Preview/Production. |
| P3 | Machinery-Modul | C/D | Mittel | Nische | Services, Images | Als Equipment-Beispiel extrahieren, nicht Core. |
| P3 | Partner-Modul | C | Niedrig bis mittel | Mittel | Images, Links | Optionales Relationship-Modul. |
| P3 | Qualifications-Modul | C/D | Mittel | Mittel | Trust Content | Optionales Credentials-Modul. |
| P3 | Konkrete Asset-Platzhalter | D/E | Niedrig | Niedrig | Public Assets | Nur als Referenz fuer Asset-Struktur. |

## 13. Konkreter Migrationsplan

### Phase 1 - Audit bestaetigen

Ziel: Report mit Blueprint-Ownern pruefen und Scope festlegen.  
Betroffene Dateien: `docs/blueprint-extraction-report.md`, Blueprint-Roadmap.  
Risiken: Zu viele optionale Module werden als Core interpretiert.  
Definition of Done: Kategorien A bis E und P0/P1-Liste bestaetigt.

### Phase 2 - Generische UI zurueckfuehren

Ziel: Core-Primitives und Standard-Sections in den Blueprint uebernehmen.  
Betroffene Dateien: `src/components/ui/*`, `src/components/sections/Hero.astro`, `FeatureGrid.astro`, `ImageText.astro`, Card-CSS.  
Risiken: Kunden-Theme wird versehentlich zum Blueprint-Default.  
Definition of Done: Story/Testseiten zeigen UI ohne Baumpflege-Inhalte.

### Phase 3 - Designsystem und Motion

Ziel: Tokens, Dark-Surface-Regeln, Focus/Hover und optionales Motion-Modul sauber trennen.  
Betroffene Dateien: `src/styles/tokens.css`, `src/styles/global.css`, `src/scripts/motion.ts`.  
Risiken: Motion versteckt Inhalte ohne JavaScript oder verletzt Reduced Motion.  
Definition of Done: Motion kann deaktiviert werden, Reduced Motion ist getestet, Theme-Werte sind austauschbar.

### Phase 4 - Content-Schemas

Ziel: Runtime-validierte Content-Modelle fuer Site Config und Services etablieren.  
Betroffene Dateien: `src/schemas/site-config.ts`, neue Service-Schemas, `src/content/services.ts`.  
Risiken: Zu starre Schemas verhindern reale Projektvarianten.  
Definition of Done: Services koennen validiert, verlinkt und als strukturierter Diff dargestellt werden.

### Phase 5 - Formulare

Ziel: Kontakt- und Bewerbungsformulare als optionale, deaktivierte Module mit Backend-Adaptervertrag definieren.  
Betroffene Dateien: `src/components/forms/*`, Form-Styles, Form-Schemas.  
Risiken: Datenschutz, Upload-Sicherheit, falsche Uebermittlungsversprechen.  
Definition of Done: Ohne Backend bleibt Submit deaktiviert, mit Adapter existieren Validierung, Spam-Schutz und Statuszustaende.

### Phase 6 - Tooling und Checks

Ziel: Init-, Placeholder-, Release-, SEO-, Legal- und Asset-Checks generalisieren.  
Betroffene Dateien: `scripts/init-project.mjs`, `scripts/check-placeholders.mjs`, Package Scripts, Check-Konfiguration.  
Risiken: Zu viele harte Regeln blockieren legitime Projekte oder zu wenige Regeln erlauben Demo-Werte.  
Definition of Done: Ein Testprojekt kann initialisiert werden und besteht Preview-Checks; Production-Checks blockieren unfertige Legal-Inhalte.

### Phase 7 - Blueprint-Testprojekt

Ziel: Blueprint gegen ein neues Dummy-/Testkundenprojekt pruefen.  
Betroffene Dateien: Blueprint-Repo plus neues Testprojekt.  
Risiken: Verdeckte Baumpflege-Kopplungen fallen erst im Rendering auf.  
Definition of Done: Testprojekt baut, hat keine Baumpflege-Texte, Checks laufen, Routes/SEO/Assets sind konsistent.

### Phase 8 - Grundlage fuer KI-CMS

Ziel: Sichere Content-Operationen mit Schema, Diff, Preview, Freigabe und Rollback vorbereiten.  
Betroffene Dateien: Content-Schemas, Init-/Validation-Tools, Agent-Dokumentation.  
Risiken: Halluzinierte Inhalte, ungueltige Relationen, ungewollte Strukturveraenderungen.  
Definition of Done: Erster End-to-End-Slice aendert eine Service-Beschreibung kontrolliert und reversibel.

## 14. Grundlage fuer das KI-CMS

### Dateien, die ein CMS bearbeiten darf

- Strukturierte Content-Dateien wie `src/content/services.ts`, nach Schema und nur in erlaubten Feldern.
- `src/config/site.ts` fuer klar freigegebene Stammdaten.
- Optional Modul-Content wie Karriere, Partner, Qualifikationen und Maschinenpark nach Fachfreigabe.
- SEO-Metadaten in Content oder Config, wenn Title/Description-Regeln validiert werden.

### Dateien, die ein CMS niemals direkt bearbeiten darf

- `src/components/**`
- `src/layouts/**`
- `src/styles/**`
- `src/scripts/**`
- `scripts/**`
- `package.json`
- `astro.config.mjs`
- `docs/decisions/**`
- Rechtstexte ohne gesonderten menschlichen Rechtsworkflow
- Public Assets, ausser ueber einen kontrollierten Asset-Upload-/Replace-Prozess

### Zentral konfigurierbare Daten

- Site-Name, Domain, Locale, SEO-Defaults, Theme-Farbe.
- Unternehmensdaten, Kontaktwege, Adresse, Oeffnungszeiten falls spaeter vorhanden.
- Navigation und aktivierte Module.
- Globale CTAs und Footer-Links.
- Formularstatus und Backend-Aktivierung.
- Structured-Data-Typen und Pflichtfelder.

### Aenderungen mit Preview-Pflicht

- Jede sichtbare Content-Aenderung.
- Navigation, CTA-Ziele, SEO, Slugs und Related Links.
- Aktivierung oder Deaktivierung optionaler Module.
- Formulare und rechtliche Hinweise.

### Aenderungen mit expliziter Bestaetigung

- Firmen-/Kontaktdaten.
- Rechtliche Inhalte und Datenschutztexte.
- Bewerbungs-, Qualifikations- und Zertifikatsaussagen.
- Technische Angaben zu Maschinen.
- Neue, entfernte oder geaenderte Slugs.
- Veroeffentlichung nach vorherigem Release-Blocker.

### Validierungen vor dem Schreiben

- Zod-/Runtime-Schema fuer Zielcontent.
- Interne Link- und Slug-Validierung.
- Pflichtfelder, Stringlaengen, URL-/E-Mail-/Telefonformate.
- Verbotene Demo- und Blueprint-Marker.
- Keine erfundenen Statuswechsel, zum Beispiel offene Stellen ohne Freigabe.
- Keine Aenderungen ausserhalb der erlaubten Zielpfade.

### Checks nach dem Schreiben

- `npm run check`
- `npm run build`
- `npm run check:placeholders`
- `npm run check:release` fuer Release-Kandidaten
- Optional Link-/A11y-/Screenshot-Checks fuer visuelle Aenderungen

### Diff-Darstellung

- Strukturiertes Feld-Diff statt reiner Textdatei, zum Beispiel Service `title`, `description`, `sections[2].content`.
- Sichtbare Vorschau der gerenderten Seite.
- Warnungen fuer Slug-, SEO-, Legal- und Relationship-Aenderungen.
- Klare Trennung zwischen vorgeschlagen, validiert, geschrieben und veroeffentlicht.

### Schutz vor ungueltigen oder widerspruechlichen Inhalten

- Nur Whitelist-Felder editierbar machen.
- Slugs standardmaessig sperren.
- Relationen automatisch pruefen.
- Kritische Aussagen mit Review-Flags versehen.
- Schreiboperationen atomar ausfuehren und bei Fehlern rollbacken.
- KI darf keine neuen Leistungen, Stellen, Qualifikationen oder Rechtstexte ohne explizite Nutzerbestaetigung erzeugen.

### Empfohlener erster End-to-End-Slice

Bester Testfall: `src/content/services.ts`.

Begruendung:

- Das Modell ist strukturiert und wird an mehreren Stellen sichtbar genutzt.
- Es gibt klare Relationen ueber `relatedServices`.
- Der Nutzen fuer Kunden ist hoch, weil Leistungstexte haeufig gepflegt werden.
- Das Risiko ist geringer als bei Recht, Bewerbungen, Uploads oder Unternehmensstammdaten.
- Preview und Build zeigen Fehler schnell.

Empfohlener Ablauf:

1. Bestehende Service-Datei lesen.
2. Aenderungsvorschlag fuer ein erlaubtes Feld erzeugen.
3. Strukturierten Diff anzeigen.
4. Schema und Relationen validieren.
5. Preview bauen.
6. Nutzer bestaetigt.
7. Datei schreiben.
8. Build und Checks ausfuehren.
9. Bei Fehlern Rollback und Fehlerbericht.

## 15. Risiken und offene Entscheidungen

| Thema | Risiko | Offene Entscheidung |
|---|---|---|
| Technische Kopplung | Verdeckte Baumpflege-Begriffe bleiben in generischem Code. | Automatischer Kopplungscheck fuer Kundennamen/Branchenmarker. |
| Architektur | Core und optionale Module verschwimmen. | Modulgrenzen vor Extraction festlegen. |
| Datenschutz | Formulare und Uploads koennen ohne Backend-Konzept riskant werden. | Backend-Adapter, Speicherort, Loeschung und Rechtstexte definieren. |
| Dateiuploads | Sensible Bewerbungsdokumente brauchen Sicherheits- und Zugriffskonzept. | Upload-Modul erst nach Infrastrukturentscheidung aktivieren. |
| Content-Versionierung | KI-Aenderungen muessen nachvollziehbar bleiben. | Branch-/Commit-/Diff-Workflow definieren. |
| Rollback | Fehlerhafte Aenderungen duerfen nicht halb geschrieben bleiben. | Atomare Schreiboperationen und Git-basierter Rollback. |
| Deployment | Preview und Produktion brauchen getrennte Freigaben. | Release-Stufen und Checkprofile festlegen. |
| Mehrmandantenfaehigkeit | Kundendaten, Themes und Module duerfen sich nicht vermischen. | Projektprofile und isolierte Configs. |
| Kundenspezifische Themes | Blueprint-Defaults koennen zu stark nach Baumpflege Busse aussehen. | Theme-Tokens und neutrale Default-Assets. |
| AI-Halluzinationen | KI erfindet Leistungen, Stellen, Qualifikationen oder Rechtsaussagen. | Whitelist-Operationen, Quellenbindung, Review-Flags. |
| Strukturveraenderungen | KI verschiebt Komponenten oder bricht APIs. | CMS nur fuer Content-Pfade, Codepfade gesperrt. |
| Rechtliche Freigabe | Impressum/Datenschutz bleiben produktionskritisch. | Rechtliche Inhalte nie automatisiert freigeben. |

## 16. Pruefung dieses Audits

Dieser Report ist die einzige fuer diese Aufgabe vorgesehene Aenderung. Da keine produktive Datei geaendert werden sollte, wurden keine Build- oder Release-Kommandos ausgefuehrt. Nach dem Schreiben ist ein pfadbezogener Diff fuer `docs/blueprint-extraction-report.md` zu pruefen.
