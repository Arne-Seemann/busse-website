# Projektplan Baumpflege Busse GmbH

## 1. Projektziel

Ziel ist eine professionelle, responsive und wartbare Website fuer die Baumpflege Busse GmbH aus Porta Westfalica. Die erste Version soll echte Stammdaten, eine glaubwuerdige Startseite, eine strukturierte Leistungsseite, Kontaktmoeglichkeiten und rechtlich gepruefte Pflichtseiten enthalten.

## 2. Aktueller Ausgangsstand

Das Projekt basiert auf einem Astro-Blueprint. Die technische Grundlage ist vorhanden: Layout, Header, Footer, Site-Konfiguration, Design-Tokens, UI-Primitives und die generischen Sections `Hero`, `FeatureGrid` und `ImageText`.

Die Startseite wurde in eine erste echte Kundenfassung ueberfuehrt. Die Route `/leistungen` ist als technisch und gestalterisch vollstaendige erste Leistungsseite umgesetzt. Sichtbare Blueprint-Demo-Inhalte auf Startseite und Leistungsseite wurden entfernt. Echte Bilder, weitere Unterseiten und rechtlich gepruefte Texte fehlen noch.

## 3. Empfohlene Sitemap

Fuer die erste Website-Version bleibt folgende Struktur sinnvoll:

- `/` - umgesetzt
- `/leistungen` - umgesetzt
- `/ueber-uns` - offen
- `/kontakt` - offen
- `/impressum` - technische Platzhalterseite, rechtlich offen
- `/datenschutz` - technische Platzhalterseite, rechtlich offen

Die Hauptnavigation verweist auf `/leistungen`. `Ueber uns` und `Kontakt` bleiben bis zur Unterseitenumsetzung funktionierende Startseitenanker: `/#ueber-uns` und `/#kontakt`.

## 4. Startseitenstruktur

1. Hero
2. Hauptleistungen
3. Ueber Baumpflege Busse
4. Fachliche Kompetenz
5. Einsatzgebiet
6. Kontaktabschluss
7. Footer

Diese Struktur vermeidet Dopplungen: Leistungen erklaeren das Angebot, der Unternehmensabschnitt schafft Vertrauen, Kompetenz nennt Qualifikationen und Arbeitsweise, Einsatzgebiet klaert die regionale Verortung, Kontakt loest die Anfrage aus.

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

1. Unterseite `/ueber-uns` mit vorhandenen Unternehmensinhalten, Qualifikationen und Platzhalterbildern aufbauen.
2. Unterseite `/kontakt` erstellen und klaeren, ob ein Formular gewuenscht und datenschutzrechtlich abgedeckt ist.
3. Echte Fotos und Logo einpflegen.
4. Rechtliche Seiten mit geprueften Angaben fertigstellen.
5. SEO-, Accessibility-, Performance- und Release-Pruefungen abschliessen.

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
- `/ueber-uns`: offen
- `/kontakt`: offen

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
- Unterseiten `/ueber-uns` und `/kontakt` sind noch nicht umgesetzt.
- Einsatzgebiet ist bewusst nur regional und ohne erfundene Ortsliste beschrieben.
- `docs/implementation/019-client-project-planning.md` fehlt im aktuellen Arbeitsbaum.