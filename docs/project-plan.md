# Projektplan Baumpflege Busse GmbH

## 1. Projektziel

Ziel ist eine professionelle, responsive und wartbare Website fuer die Baumpflege Busse GmbH aus Porta Westfalica. Die erste Version soll echte Stammdaten, eine glaubwuerdige Startseite, eine strukturierte Leistungsseite, Kontaktmoeglichkeiten und rechtlich gepruefte Pflichtseiten enthalten.

## 2. Aktueller Ausgangsstand

Das Projekt basiert auf einem Astro-Blueprint. Die technische Grundlage ist vorhanden: Layout, Header, Footer, Site-Konfiguration, Design-Tokens, UI-Primitives, die generischen Sections `Hero`, `FeatureGrid` und `ImageText` sowie zentrale Datenquellen fuer Services und Qualifikationen unter `src/content/`.

Die Startseite wurde in eine erste echte Kundenfassung ueberfuehrt. Die Route `/leistungen` ist als technisch und gestalterisch vollstaendige erste Leistungsseite umgesetzt. Sichtbare Blueprint-Demo-Inhalte auf Startseite und Leistungsseite wurden entfernt. Echte Bilder, weitere Unterseiten und rechtlich gepruefte Texte fehlen noch.

Der vollstaendige Umfang der bestehenden Website wurde in `docs/content-migration.md` erfasst. Diese Migrationsmatrix ist ab sofort die verbindliche Grundlage fuer weitere Seitenumsetzungen.

## 3. Empfohlene Sitemap

Fuer die vollstaendige Migration bleibt folgende Struktur sinnvoll:

- `/` - umgesetzt
- `/leistungen` - umgesetzt, verlinkt alle Detailseiten
- `/ueber-uns` - umgesetzt, inhaltlich pruefpflichtig
- `/maschinenpark` - umgesetzt, technische Angaben pruefpflichtig
- `/partner` - umgesetzt, Partnerbeziehung und RAL-GZ-Angaben pruefpflichtig
- `/karriere` - umgesetzt, Stellenstatus, Bewerbungsweg und Formular-Backend pruefpflichtig
- `/kontakt` - umgesetzt, Formularuebermittlung und Datenschutzfreigabe offen
- `/impressum` - technische Platzhalterseite, rechtlich offen
- `/datenschutz` - technische Platzhalterseite, rechtlich offen

Zusaetzlich sind elf Leistungsdetailseiten unter `/leistungen/...` technisch umgesetzt und werden statisch aus zentralen Service-Daten generiert. Die Hauptnavigation verweist aktuell auf `/leistungen`, `/ueber-uns`, `/maschinenpark`, `/partner` und `/karriere`. Kontakt ist als hervorgehobener Header-CTA umgesetzt; das Logo fuehrt zur Startseite.

## 4. Startseitenstruktur

1. Hero
2. Hauptleistungen
3. Ueber Baumpflege Busse
4. Fachliche Kompetenz
5. Weitere Einblicke zu Maschinenpark, Partner und Karriere
6. Einsatzgebiet
7. Kontaktabschluss
8. Footer

Diese Struktur vermeidet Dopplungen: Leistungen erklaeren das Angebot, der Unternehmensabschnitt schafft Vertrauen, Kompetenz nennt Qualifikationen und Arbeitsweise, weitere Einblicke fuehren zu vorhandenen Unterseiten, Einsatzgebiet klaert die regionale Verortung, Kontakt loest die Anfrage aus.

## 5. Inhaltsmatrix

| Seite | Abschnitt | Zweck | Content benoetigt | Vorhandene Komponente | Fehlende Komponente |
| --- | --- | --- | --- | --- | --- |
| Startseite | Hero | Positionierung und Anfrage | echter Titel, Einleitung, CTAs, Hero-Bild | Hero | - |
| Startseite | Hauptleistungen | Leistungsueberblick | sechs gebuendelte Leistungsthemen | FeatureGrid | - |
| Startseite | Ueber uns | Vertrauen und Einordnung | Text zu Tristan Busse, Qualifikation, Standort, About-Bild | ImageText | - |
| Startseite | Fachliche Kompetenz | Qualifikationen und Arbeitsweise | Qualifikationen, Beratung, Planung | FeatureGrid | - |
| Startseite | Einsatzgebiet | regionale Verortung | Standort Porta Westfalica, konkrete Anfrage zur Abstimmung | Section, Heading | - |
| Startseite | Kontaktabschluss | Anfrage ausloesen | Telefon, E-Mail, 24-Stunden-Notdienst bei Sturmschaeden | Section, Heading, ButtonLink | spaeter optional ContactCta |
| Leistungen | Hero | Einstieg in das Leistungsspektrum | Titel, Einleitung, CTAs, Service-Hero-Bild | Hero | - |
| Leistungen | Leistungsnavigation | schnelle Orientierung | Anker zu allen Leistungsbereichen | Section, Heading | - |
| Leistungen | Baumpflege | Pflege und Kronenarbeiten erklaeren | bekannte Pflegeleistungen, lokales Bild | ImageText, Card | - |
| Leistungen | Baumfaellungen | Faellungen sachlich einordnen | Planung, Standort, sichere Durchfuehrung, lokales Bild | ImageText, Card | - |
| Leistungen | Baumkontrolle | Beratung und Einschaetzung | Zustand, Pflegebedarf, Qualifikation | FeatureGrid | - |
| Leistungen | Landschaftspflege | Gehoelz- und Flaechenpflege | Hecken, Straeucher, Flaechen, lokales Bild | ImageText, Card | - |
| Leistungen | Forst/Spezial | Forst-, Boden- und Standortthemen | Forstarbeiten, Bodenarbeiten, Standortverbesserung | FeatureGrid | - |
| Leistungen | Naturschutz | oekologische Begleitung einordnen | fachliche Begleitung, keine Rechtsberatung | Section, Heading, Card | - |
| Leistungen | Produkte/Zaunbau | weitere bekannte Angebote | Brennholz, Hackschnitzel, Zaunbau | FeatureGrid | - |
| Leistungen | Motorsaegenkurse | Kursangebot neutral nennen | individuelle Abstimmung | Section, Heading, Card | - |
| Leistungen | Sturmschaeden | Notdienst sichtbar machen | Telefon, 24-Stunden-Notdienst, lokales Bild | Section, Heading, ButtonLink | - |
| Ueber uns | Unternehmensprofil | tieferes Vertrauen | Unternehmensgeschichte, Fotos, Arbeitsweise | Hero, ImageText | ggf. zusaetzlicher Inhaltsblock |
| Kontakt | Kontaktaufnahme | direkte Kontaktwege | ggf. Formularentscheidung, Erreichbarkeit, Datenschutzinfo | UI-Primitives | ggf. Formular-Komponenten |
| Impressum | Rechtspflicht | rechtlich gepruefte Angaben | freigegebene Impressumsdaten | bestehende Seite | Rechtsfreigabe |
| Datenschutz | Rechtspflicht | Datenschutzhinweise | Drittanbieter, Hosting, Formulare, Analytics | bestehende Seite | Rechtsfreigabe |

## 6. Vorhandene Komponenten

- `Hero`: umgesetzt und auf Startseite sowie Leistungsseite eingesetzt.
- `FeatureGrid`: umgesetzt und fuer Leistungs- und Kompetenzuebersichten eingesetzt.
- `ImageText`: umgesetzt und fuer Unternehmens- sowie Leistungsabschnitte eingesetzt.
- `Section`: direkt fuer Einsatzgebiet, Kontaktabschluss und projektspezifische Leistungsbloecke nutzbar.
- `Container`: ueber Sections und Layout-Primitives genutzt.
- `Heading`: direkt fuer projektspezifische Abschnitte nutzbar.
- `Card`: fuer Listen- und Hinweisbloecke nutzbar.
- `ButtonLink`: fuer Header, Hero, ImageText, Notdienst und Kontaktabschluss nutzbar.
- `Header`: kundenspezifisch mit Wortmarke, Navigation, aktivem Seitenzustand, Notdiensttelefon und CTA angepasst.
- `Footer`: kundenspezifisch mit Stammdaten und Rechtslinks angepasst.

## 7. Fehlende Sections

Aktuell zwingend fehlt keine weitere generische Section fuer Startseite oder Leistungsseite. Ein spaeterer `ContactCta` kann sinnvoll werden, wenn Kontaktabschluesse auf mehreren Unterseiten wiederholt werden. `Process`, `FAQ`, `Gallery` oder `ProjectGrid` sollen erst entstehen, wenn freigegebene Inhalte dafuer vorliegen.

## 8. Prioritaeten

1. Vollstaendigen visuellen Responsive-, Accessibility- und Polish-Pass im Browser ausfuehren.
2. Startseite und `/leistungen` redaktionell final auf vollstaendigen Altumfang pruefen.
3. Rechtliche Seiten mit geprueften Angaben fertigstellen.
4. Rechtsseiten und finalen Release-Pass nach Freigabe ausfuehren.

## 9. Design-Grundrichtung

Die erste Richtung ist ruhig, hochwertig, ehrlich, robust, naturverbunden, fachlich und regional. Die Farbwelt nutzt sehr dunkles Waldgruen, gedaempftes Salbeigruen, warme helle Hintergruende, dunkle Textfarben und einen sparsamen warmen Akzent. Die Typografie verwendet System-Fonts ohne externe Aufrufe.

## 10. Benoetigte Inhalte und Medien

### Stammdaten

- gepruefte vollstaendige Impressumsangaben
- rechtlich relevante Register-, Steuer- oder Kammerangaben, sofern erforderlich
- Erreichbarkeitszeiten, falls sie genannt werden sollen

### Leistungen

- freigegebene finale Kurz- und Langtexte je Hauptleistung
- Priorisierung der wichtigsten Leistungen
- Entscheidung, ob Brennholz, Hackschnitzel, Zaunbau und Motorsaegenkurse prominent bleiben sollen
- Konkretisierung, welche Leistungen regelmaessig und welche nur nach Abstimmung angeboten werden

### Unternehmen

- kurze Unternehmensgeschichte, falls gewuenscht
- konkrete Arbeitsweise
- Zielgruppen
- Teamangaben, falls oeffentlich gewuenscht

### Medien

- Logo oder Wortmarke
- echtes Hero-Foto
- Unternehmens- oder Unternehmerfoto
- Arbeitsbilder
- Leistungsbilder fuer Baumpflege, Faellung, Landschaftspflege und Sturmschaeden
- Fahrzeug- oder Ausruestungsbilder, falls nutzbar
- Projekt- oder Vorher-Nachher-Bilder, falls freigegeben

### Vertrauen

- Bewertungen
- Referenzen
- Kundenstimmen
- Mitgliedschaften oder Nachweise, nur falls belegt und nutzbar

## 11. Rechtliche und technische Abhaengigkeiten

Impressum und Datenschutz muessen vor Veroeffentlichung fachlich und rechtlich geprueft werden. Datenschutz muss eingesetzte Drittanbieter, Hosting, Formulare, Karten, Analysewerkzeuge und externe Fonts korrekt beruecksichtigen. Aktuell werden keine externen Bilder oder Fonts eingesetzt.

## 12. Umsetzungsphasen

### Phase 1 - Startseitenbasis

Status: umgesetzt als erste Kundenfassung.

### Phase 2 - Seitenstruktur

- `/leistungen`: umgesetzt
- `/ueber-uns`: umgesetzt, inhaltlich pruefpflichtig
- `/kontakt`: umgesetzt, Formularuebermittlung und Datenschutzfreigabe offen
- `/maschinenpark`: umgesetzt, technische Angaben pruefpflichtig
- `/partner`: umgesetzt, Partnerbeziehung und RAL-GZ-Angaben pruefpflichtig
- `/karriere`: umgesetzt, Stellenstatus, Bewerbungsweg und Formular-Backend pruefpflichtig
- Leistungsdetailseiten: technisch umgesetzt

### Phase 3 - Vertrauens- und Zusatzinhalte

- echte Medien
- Referenzen oder Galerie, falls freigegeben
- FAQ nur bei echtem Bedarf
- Prozessdarstellung nur bei echtem Bedarf

Status: offen.

### Phase 4 - Veroeffentlichung

- echte Rechtstexte
- SEO-Metadaten je Seite
- Bildoptimierung
- Accessibility-Pruefung
- Performance-Pruefung
- Placeholder- und Release-Checks
- Deployment

Status: offen.

## 13. Definition of Done

- responsive Darstellung ohne horizontalen Overflow
- funktionierende Navigation
- vollstaendige Startseite
- benoetigte Unterseiten vorhanden
- echte Kontaktdaten
- optimierte lokale Bilder
- genau ein `h1` pro Seite
- sinnvolle Metadaten
- keine sichtbaren Blueprint-Demotexte
- keine unerwarteten Platzhalter
- gepruefte rechtliche Seiten
- erfolgreiche technische Checks
- Tastaturbedienbarkeit
- ausreichende Kontraste
- Deployment erfolgreich

## 14. Offene Punkte

- Rechtstexte sind nicht freigegeben.
- Echte Fotos fehlen.
- Logo oder finale Wortmarke fehlen.
- Finale Leistungsredaktion fehlt.
- Formularuebermittlung, Datenschutzfreigabe, Erreichbarkeitszeiten und Einsatzgebietsgrenzen fuer `/kontakt` sind pruefpflichtig.
- Stellenstatus, Anforderungen, Arbeitszeit, Weiterbildung, Bewerbungsadresse, Datenschutzfreigabe und Backend-Anbindung fuer die Direktbewerbung auf `/karriere` sind pruefpflichtig.
- Partnerbeziehung, RAL-GZ-Angaben und externe URL fuer `/partner` sind pruefpflichtig.
- Elf Leistungsdetailseiten sind technisch umgesetzt und inhaltlich weiterhin pruefpflichtig.
- Vollstaendige Migrationsmatrix liegt in `docs/content-migration.md`.
- Einsatzgebiet ist bewusst nur regional und ohne erfundene Ortsliste beschrieben.
- `docs/implementation/019-client-project-planning.md` fehlt im aktuellen Arbeitsbaum.




### Stand nach Iteration 031

- Navigation wurde bereinigt: Logo als Startseitenlink, flache Hauptnavigation fuer Inhaltsseiten, Kontakt als hervorgehobener CTA.
- Footer wurde als Unternehmensblock, wichtige Seiten, Kontaktblock sowie Recht unten bestaetigt.
- CTA-Vokabular wurde reduziert: Projektanfragen laufen ueber `/kontakt`, Leistungslinks ueber `/leistungen`, direkte Telefon-/E-Mail-Links bleiben klar benannt.
- Startseite enthaelt einen kompakten Verweisblock zu Maschinenpark, Partner und Karriere.
- Projektweite HTML- und interne-Link-Pruefung ueber `dist` war erfolgreich; 20 statische Seiten werden gebaut.
- Visuelle Browser-Viewport-Pruefung konnte in dieser Sitzung mangels Browser-REPL nicht ausgefuehrt werden; statische Responsive-Pruefung ergab keine festen Breiten-/Hoehenrisiken.
### Stand nach Iteration 032

- `astro.config.mjs` nutzt `siteConfig.site.url` als zentrale Site-URL.
- Das zentrale Layout rendert Canonical, Robots, Open Graph, Twitter/X Card, Theme-Color, Favicon-/Manifest-Links und LocalBusiness-JSON-LD.
- `/sitemap.xml`, `/robots.txt` und `/site.webmanifest` werden als statische Astro-Endpunkte erzeugt.
- `/404.html` ist als technische noindex-Fehlerseite umgesetzt.
- Lokale Favicons, Manifest-Icons und ein vorlaeufiges 1200x630-OG-Bild liegen im `public/`-Bereich.
- Der Release-Checker prueft neben Blueprint-Platzhaltern nun auch zentrale technische SEO-Basisdateien und Layout-Metadaten.
- Release bleibt ausschliesslich wegen Impressum und Datenschutz blockiert.
