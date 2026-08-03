# Content-Migration Baumpflege Busse GmbH

## Zielbild

Die neue Astro-Website soll den relevanten Inhaltsumfang der bisherigen Website technisch und strukturell vollstaendig abbilden. Bestehende funktionsfaehige Seiten bleiben erhalten. Fehlende Seiten werden in spaeteren Iterationen umgesetzt, zuerst auf Basis strukturierter Inhaltsdaten, lokaler Platzhalterbilder und statischer Astro-Routen.

Verbindliche Quelle ist ausschliesslich `https://www.baumpflege-busse.de/`. Nicht uebernommen werden WordPress-Systemseiten, Medienseiten, Tags, Archive, Suchseiten oder sonstige technische Alt-Routen.

## Vollstaendige Quell-Sitemap

Hauptseiten:

- `/` - Startseite
- `/leistungen/` - Leistungsuebersicht
- `/baumpflege-busse/ueber-uns/` - Ueber uns
- `/baumpflege-busse/maschinenpark/` - Maschinenpark und Ausruestung
- `/baumpflege-busse/partner/` - Partner
- `/karriere/` - Karriere
- `/kontakt/` - Kontakt
- `/impressum/` - Impressum
- `/datenschutzerklaerung/` - Datenschutz

Leistungsdetailseiten:

- `/leistungen/baumfaellungen-und-baumpflege/`
- `/leistungen/beratende-dienstleistungen/`
- `/leistungen/bodenarbeiten-und-erdarbeiten/`
- `/leistungen/heckenschnitte-und-formschnitte/`
- `/leistungen/landschaftspflege/`
- `/leistungen/motorsaegen-lehrgaenge/`
- `/leistungen/naturschutz-und-oekologische-baubegleitung/`
- `/leistungen/verkauf-von-brennholz/`
- `/leistungen/verkauf-von-hackschnitzel/`
- `/leistungen/24-stunden-sturmschaedenbeseitung/`
- `/leistungen/zaunbau/`

## Vollstaendige Ziel-Sitemap

Hauptseiten:

- `/`
- `/leistungen`
- `/ueber-uns`
- `/maschinenpark`
- `/partner`
- `/karriere`
- `/kontakt`
- `/impressum`
- `/datenschutz`

Leistungsseiten:

- `/leistungen/baumfaellungen-und-baumpflege`
- `/leistungen/beratung`
- `/leistungen/boden-und-erdarbeiten`
- `/leistungen/hecken-und-formschnitt`
- `/leistungen/landschaftspflege`
- `/leistungen/motorsaegen-lehrgaenge`
- `/leistungen/naturschutz-und-baubegleitung`
- `/leistungen/brennholz`
- `/leistungen/hackschnitzel`
- `/leistungen/sturmschadenservice`
- `/leistungen/zaunbau`

Die Zielrouten sind deutschsprachig, dauerhaft, sprechend, SEO-tauglich und frei von WordPress-Strukturresten.

## URL-Mapping alt -> neu

| Alt | Neu | Status |
| --- | --- | --- |
| `/` | `/` | teilweise vorhanden |
| `/leistungen/` | `/leistungen` | teilweise vorhanden |
| `/baumpflege-busse/ueber-uns/` | `/ueber-uns` | technisch vorhanden; Inhalte pruefpflichtig |
| `/baumpflege-busse/maschinenpark/` | `/maschinenpark` | technisch vorhanden; technische Angaben pruefpflichtig |
| `/baumpflege-busse/partner/` | `/partner` | technisch vorhanden; Partnerbeziehung und RAL-GZ-Angaben pruefpflichtig |
| `/karriere/` | `/karriere` | technisch vorhanden; Stellenstatus, Bewerbungsweg und Formular-Backend pruefpflichtig |
| `/kontakt/` | `/kontakt` | technisch vorhanden; Formularuebermittlung und Datenschutzfreigabe offen |
| `/impressum/` | `/impressum` | rechtlich zu pruefen |
| `/datenschutzerklaerung/` | `/datenschutz` | rechtlich zu pruefen |
| `/leistungen/baumfaellungen-und-baumpflege/` | `/leistungen/baumfaellungen-und-baumpflege` | fehlt |
| `/leistungen/beratende-dienstleistungen/` | `/leistungen/beratung` | fehlt |
| `/leistungen/bodenarbeiten-und-erdarbeiten/` | `/leistungen/boden-und-erdarbeiten` | fehlt |
| `/leistungen/heckenschnitte-und-formschnitte/` | `/leistungen/hecken-und-formschnitt` | fehlt |
| `/leistungen/landschaftspflege/` | `/leistungen/landschaftspflege` | fehlt |
| `/leistungen/motorsaegen-lehrgaenge/` | `/leistungen/motorsaegen-lehrgaenge` | fehlt |
| `/leistungen/naturschutz-und-oekologische-baubegleitung/` | `/leistungen/naturschutz-und-baubegleitung` | fehlt |
| `/leistungen/verkauf-von-brennholz/` | `/leistungen/brennholz` | fehlt |
| `/leistungen/verkauf-von-hackschnitzel/` | `/leistungen/hackschnitzel` | fehlt |
| `/leistungen/24-stunden-sturmschaedenbeseitung/` | `/leistungen/sturmschadenservice` | fehlt |
| `/leistungen/zaunbau/` | `/leistungen/zaunbau` | fehlt; Quellinhalt gesondert nachfassen |

## Statusmatrix

| Zielseite | Status | Iteration | Hinweis |
| --- | --- | --- | --- |
| `/` | teilweise vorhanden | 008 | Startseite inhaltlich ergaenzen |
| `/leistungen` | teilweise vorhanden | 008 | Uebersicht mit Detailseitenlinks ergaenzen |
| `/ueber-uns` | technisch vorhanden | 003 | Unternehmensgeschichte, Zielgruppen und Qualifikationen; Angaben pruefen |
| `/maschinenpark` | technisch vorhanden | 004 | Maschinenbestand umgesetzt; Modelle und Leistungsdaten pruefen |
| `/partner` | technisch vorhanden | 005 | Forstservice Wollbrink; Partnerbeziehung, RAL-GZ-Angaben und externe URL pruefen |
| `/karriere` | technisch vorhanden | 006 | Stellenangebot, Anforderungen, Arbeitszeit, Weiterbildung, Bewerbungsadresse, Formular-Backend und Datenschutzfreigabe bestaetigen |
| `/kontakt` | technisch vorhanden | 007 | Formularoberflaeche vorbereitet; Versand, Datenschutz, Zeiten und Einsatzgebiet pruefen |
| `/impressum` | rechtlich zu pruefen | 012 | Technische Platzhalterseite existiert |
| `/datenschutz` | rechtlich zu pruefen | 012 | Technische Platzhalterseite existiert |
| alle Leistungsdetails | technisch vorhanden | 002 | Statisch generiert aus `src/content/services.ts` |

## Inhaltsmatrix je Seite

### Startseite

- URL: `https://www.baumpflege-busse.de/`
- Seitentitel: `Baumpflege Busse GmbH - Ihr Experte fuer Baumpflege`
- Hauptinhalt: Meisterbetrieb aus Porta Westfalica, fachgerechte Baumpflege, Fachverband gepruefter Baumpfleger, Verkehrssicherheit, Waldwirtschaft, Gartenbepflanzung, Seilklettertechnik, Problembaumfaellungen, Leistungsuebersicht, Qualifikationen, Kontakt-CTA.
- Unterueberschriften: `Fachgerechte Baumpflege`, `Unsere Leistungen`, `Unsere Qualifikationen`.
- Listen: elf Leistungslinks inklusive Sturmschadenbeseitigung; Qualifikationsliste.
- Qualifikationen: FLL Baumkontrolleur, Seilklettertechnik A+B, PSA-Pruefer fuer Absturzsicherungsmaterial, Ausbilder fuer Brennholzscheine/AS-Baum I/AS-Baum II, EAC European Tree Worker, Fachagrarwirt fuer Baumpflege, Forstwirtschaftsmeister.
- Kontakt/CTA: 24h-Notdienst, Telefon, E-Mail, `Kontakt aufnehmen`.
- Interne Links: Leistungen, Kontakt, alle Leistungsdetailseiten, Unternehmensseiten.
- Externe Links: Instagram im Footer.
- Bilder: Hero-/Arbeitsbilder, Qualifikationsgrafiken, Footer-/Logo-Bild.
- Pruefbeduerftig: Fachverband, alle Qualifikationen, Instagram, Notdienst, Firmierung `Inh.` vs GmbH.
- Zielroute: `/`
- Komponenten: `Hero`, `FeatureGrid`, `ImageText`, `Section`, `Heading`, `Card`, `ButtonLink`.
- Platzhalterbilder: `hero/home-hero.svg`, `about/company-intro.svg`, `qualifications/*.svg`, `services/*.svg`.
- SEO-Title: `Baumpflege Busse | Baumpflege in Porta Westfalica`
- SEO-Description: `Baumpflege Busse GmbH in Porta Westfalica: Baumpflege, Baumfaellungen, Beratung, Landschaftspflege, Qualifikationen und 24-Stunden-Hilfe bei Sturmschaeden.`
- Status: teilweise vorhanden.

### Leistungen

- URL: `https://www.baumpflege-busse.de/leistungen/`
- Seitentitel: `Leistungen | Baumpflege Busse GmbH`
- Hauptueberschrift: `Unsere Leistungen`
- Hauptinhalt: etabliertes Unternehmen, Meisterbetrieb, Privatkunden, gewerbliche Kunden, Staedte und Kommunen, Baumfaellung, Baumpflege, Forstberatung, Hackschnitzel, Brennholz, Motorsaegen-Kurse.
- Liste: Baumfaellungen und Baumpflege; Beratende Dienstleistungen; Bodenarbeiten und Erdarbeiten; Heckenschnitte und Formschnitte; Landschaftspflege; Motorsaegen-Lehrgaenge; Naturschutz und oekologische Baubegleitung; Verkauf von Brennholz; Verkauf von Hackschnitzel; Zaunbau; Sturmschadenservice.
- CTA: Kontakt bei nicht aufgefuehrter Leistung.
- Zielroute: `/leistungen`
- Komponenten: `Hero`, `FeatureGrid`, `Section`, `Heading`, `ButtonLink`.
- Platzhalterbilder: `services/services-hero.svg`, `services/service-overview.svg`.
- SEO-Title: `Leistungen | Baumpflege Busse`
- SEO-Description: `Leistungen von Baumpflege Busse in Porta Westfalica: Baumpflege, Baumfaellungen, Beratung, Landschaftspflege, Motorsaegenkurse, Brennholz und Sturmschadenservice.`
- Status: teilweise vorhanden.

### Ueber uns

- URL: `/baumpflege-busse/ueber-uns/`
- Hauptueberschrift: `Ueber uns`
- Hauptinhalt: Ansprechpartner Tristan Busse; Erfahrung als angestellter Baumkletterer; Weiterbildungen; FLL-Baumkontrolleur; Fachagrarwirt; Forstwirtschaftsmeister; Gruendung 2017 als `T.J. Busse Baumfaellung & Baumpflege`; Wachstum zur Baumpflege Busse GmbH; Privatkunden, Gewerbe, Staedte und Kommunen; ganzheitliche Baumbetrachtung; Problembaumfaellungen; Aus- und Weiterbildung.
- Qualifikationen: FLL, Fachagrarwirt, Forstwirtschaftsmeister, Ausbilder AS-Baum I/II und Brennholzscheine, Carving-Kurse nach Wunsch.
- Pruefbeduerftig: Gruendungsjahr, alte Firmierung, Ausbilderrollen, Carving-Kurse.
- Zielroute: `/ueber-uns`
- Komponenten: `Hero`, `ImageText`, `FeatureGrid`, `Section`, `Card`.
- Platzhalterbilder: `about/tristan-busse.svg`, `about/company-history.svg`, `qualifications/*.svg`.
- SEO: `Ueber uns | Baumpflege Busse`; Description zu Tristan Busse, Qualifikationen und Arbeitsweise.
- Status: technisch vorhanden; finale Textfreigabe, echte Fotos und einzelne Qualifikations-/Zeitangaben pruefen.

### Maschinenpark

- URL: `/baumpflege-busse/maschinenpark/`
- Hauptueberschrift: `Maschinenpark und Ausruestung`
- Hauptinhalt: umfangreicher Maschinen- und Fuhrpark fuer Baumarbeiten, Erdarbeiten, Abfuhr; Zusammenarbeit mit Forstservice Wollbrink.
- Maschinen: Ruthmann Hubsteiger; FSI Stubbenfraese; Allrad-Sprinter und Kippanhaenger; Kubota Minibagger mit DMS Sortiergreifer, Westtech Woodcracker, Roderechen, Kegelspalter, Loeffeln; Heizohack HM 6-300 VM; Greenmech Raupenhaecksler; Haecksler-Profi; Remarc LS EPS; Husqvarna/Stihl-Saegen; Nordforest Spillwinde; Verkehrssicherungsanhaenger; Kleingeraete.
- Technische Daten: Hubsteiger bis 23 m; Heizohack bis 35 cm; Greenmech bis 22 cm; Westtech bis ca. 20 cm; Remarc 9 m Sauggarnitur.
- Besonderheit: Redaktionsnotiz `=Verlinkung zur Verkauf von Hackschnitzel Seite` entfernen und spaeter echten Link setzen.
- Pruefbeduerftig: alle Maschinenmodelle und Leistungsdaten.
- Zielroute: `/maschinenpark`
- Komponenten: `Hero`, `ImageText`, `Section`, `Heading`, `Card`.
- Platzhalterbilder: `machinery/*.svg`.
- SEO: `Maschinenpark | Baumpflege Busse`; Description zu Hubsteiger, Stubbenfraese, Minibagger, Haechslern und Spezialgeraeten.
- Status: technisch vorhanden; echte Fotos, finale Redaktion, Maschinenmodelle und technische Angaben pruefen.

### Partner

- URL: `/baumpflege-busse/partner/`
- Hauptueberschrift: `Partner von Baumpflege Busse`
- Hauptinhalt: Nachhaltigkeit der Waldbewirtschaftung, ganzheitliche Baumfaellung, Weiterverarbeitung zu Brennholz/Hackschnitzeln, Zusammenarbeit mit Forstservice Wollbrink.
- Partner: Forstservice Wollbrink.
- Qualifikationen Partner: RAL-GZ 224/1 Holzernte, RAL-GZ 224/2 Holzruecken.
- Liste: Rueckearbeiten mit Funkraupe, Brennholz-Aufarbeitung mit mobilem Saegespaltautomat, Brennholz-Verkauf, Wurzelstockfraese.
- Pruefbeduerftig: Partnerbeziehung, Zertifizierungen, externe URL.
- Zielroute: `/partner`
- Komponenten: `Hero`, `ImageText`, `FeatureGrid`, `Card`.
- Platzhalterbilder: `partners/partner-hero-placeholder.svg`, `partners/forstservice-wollbrink-placeholder.svg`.
- SEO: `Partner | Baumpflege Busse`; Description zu Forstservice und Holzverarbeitung.
- Status: technisch vorhanden; Partnerbeziehung, RAL-GZ-Angaben, externe URL, echte Logos und finale Redaktion pruefen.

### Karriere

- URL: `/karriere/`
- Hauptueberschrift: `Werde Teil von Baumpflege Busse!`
- Hauptinhalt: wachsender Fachbetrieb im Kreis Minden-Luebbecke, abwechslungsreicher Arbeitsplatz, Weiterbildung intern/extern, Bewerbungen per E-Mail.
- Stelle: `Fachpersonal im Bereich Baumpflege (m/w/d)`, Vollzeit oder Teilzeit nach Ruecksprache.
- Aufgaben: Hubsteiger, Seilklettertechnik, Kronenpflege, Totholzentfernung, Lichtraumprofilschnitte, Baumfaellungen, Abtragungen, Motorsaege, Neuanpflanzung, Jungbaumpflege, Schutzmassnahmen, Haeckselarbeiten, Hackschnitzel.
- Profil: Ausbildung GaLaBau/Forst/Landwirtschaft plus ETW/ETT/FAW ideal; SKT-A/B; Hubsteiger; AS-Baum I/II; Fuehrerschein C/C1; FLL-Kenntnisse.
- Pruefbeduerftig: ob Stelle aktuell offen ist, Anforderungen, Arbeitszeit, Weiterbildung.
- Zielroute: `/karriere`
- Komponenten: `Hero`, Job-Card, `FeatureGrid`, `Section`.
- Platzhalterbilder: `careers/karriere-hero-placeholder.svg`, `careers/karriere-team-placeholder.svg`, `careers/karriere-arbeit-placeholder.svg`.
- SEO: `Karriere | Baumpflege Busse`; Description zu Stellen, Aufgaben, Weiterbildung und Bewerbung.
- Status: technisch vorhanden; Stellenstatus, Anforderungen, Arbeitszeit, Weiterbildung, Bewerbungsadresse, Formular-Backend, Datenschutzfreigabe und finale Redaktion pruefen.

### Kontakt

- URL: `/kontakt/`
- Hauptueberschrift: `Kontakt`
- Hauptinhalt: Einsatz in und um Kreis Minden-Luebbecke, 24-Stunden-Service bei Sturmschaeden, Kontaktblock.
- Kontaktangaben: Baumpflege Busse GmbH; Tristan Busse, Forstwirtschaftsmeister und staatlich gepruefter Fachagrarwirt fuer Baumpflege; Eisberger Strasse 209, 32457 Porta Westfalica; 0177/8998813; baumpflege-busse@gmx.net.
- Formular: nicht vortaeuschen; erst mit Versand- und Datenschutzstrategie.
- Pruefbeduerftig: Einsatzgebiet, Notdienst, Formularstrategie.
- Zielroute: `/kontakt`
- Komponenten: `Hero`, `Section`, `Card`, `ButtonLink`.
- Platzhalterbilder: `contact/kontakt-hero-placeholder.svg`, `contact/kontakt-beratung-placeholder.svg`.
- SEO: `Kontakt | Baumpflege Busse`; Description zu Telefon, E-Mail, Adresse und Notdienst.
- Status: technisch vorhanden; Formularuebermittlung, Datenschutzfreigabe, Erreichbarkeitszeiten, Einsatzgebietsgrenzen und finale Kontaktdaten pruefen.

### Impressum

- URL: `/impressum/`
- Inhalt: Baumpflege Busse GmbH; vertretungsberechtigter Geschaeftsfuehrer Tristan Busse; Adresse; Telefon; E-Mail; Registergericht Bad Oeynhausen; HRB 19810; USt-ID DE 369186720; redaktionell verantwortlich Tristan Busse.
- Pruefbeduerftig: vollstaendige rechtliche Angaben und alte Schreibfehler.
- Zielroute: `/impressum`
- Status: rechtlich zu pruefen.

### Datenschutz

- URL: `/datenschutzerklaerung/`
- Inhalt: Datenschutz auf einen Blick, Hosting Mittwald, Cookies, Borlabs, Server-Logs, Kontaktformular, E-Mail/Telefon/Fax, YouTube und weitere Plugin-/Tool-Hinweise.
- Pruefbeduerftig: alte WordPress-/Borlabs-/YouTube-/Formularangaben gegen neuen Astro-Stand pruefen.
- Zielroute: `/datenschutz`
- Status: rechtlich zu pruefen.

## Leistungsdetailseiten

| Zielroute | Quelle | Kernaussagen | Status |
| --- | --- | --- | --- |
| `/leistungen/baumfaellungen-und-baumpflege` | `/leistungen/baumfaellungen-und-baumpflege/` | Fachverband, Baumpflege, Faellung, Sicherung, Seilklettertechnik, Problembaumfaellung, Baumkontrollen, Sturmschaden-Notdienst, ZTV, FLL, Jungbaumschnitt | technisch vorhanden |
| `/leistungen/beratung` | `/leistungen/beratende-dienstleistungen/` | Waldwirtschaft, Forstwirtschaft, Zukunftswaelder, Grenzbaeume, nachhaltiges Handeln | technisch vorhanden |
| `/leistungen/boden-und-erdarbeiten` | `/leistungen/bodenarbeiten-und-erdarbeiten/` | Wurzel-/Stubbenentfernung, Bodenqualitaet, Mini-Bagger, Modellierung, Gruben, Graeben | technisch vorhanden |
| `/leistungen/hecken-und-formschnitt` | `/leistungen/heckenschnitte-und-formschnitte/` | Heckenpflege, Schnittzeitpunkte, Formschnitt, Bundesnaturschutzgesetz, Obstbaum- und Strauchschnitt | technisch vorhanden |
| `/leistungen/landschaftspflege` | `/leistungen/landschaftspflege/` | Garten-, Landschafts-, Stadt- und Kommunalflaechen, Biodiversitaet, Rasen, Strauch, Gruenschnitt, Efeu | technisch vorhanden |
| `/leistungen/motorsaegen-lehrgaenge` | `/leistungen/motorsaegen-lehrgaenge/` | AS-Baum I, AS-Baum II, Brennholzschein, Theorie/Praxis, Carving nach Ruecksprache | technisch vorhanden |
| `/leistungen/naturschutz-und-baubegleitung` | `/leistungen/naturschutz-und-oekologische-baubegleitung/` | Baumschutz, Wurzelschutz, Schutzzauene, Ausgleichs-/Ersatzmassnahmen, Vogelkaesten, Zukunftswaelder | technisch vorhanden |
| `/leistungen/brennholz` | `/leistungen/verkauf-von-brennholz/` | regionales Holz, kein Auslandszukauf, Holzarten, frisch/getrocknet, 25-50 cm, SRM/RM/FM, Lieferung/Selbstabholung | technisch vorhanden |
| `/leistungen/hackschnitzel` | `/leistungen/verkauf-von-hackschnitzel/` | eigener Hacker, Hackschnitzel fuer Garten, Wege, Kompost, Hochbeet, Heizung, Veranstaltungen, SRM/m3 | technisch vorhanden |
| `/leistungen/sturmschadenservice` | `/leistungen/24-stunden-sturmschaedenbeseitung/` | 24h-Notdienst, Sicherung, Beseitigung, Abfuhr, Seilklettertechnik, Maschinenpark, Verkehrssicherheitsbegutachtung | technisch vorhanden |
| `/leistungen/zaunbau` | `/leistungen/zaunbau/` | in Navigation vorhanden, Inhalt vor Umsetzung nachfassen | technisch vorhanden; Inhalt pruefpflichtig |

## Asset-Bedarf

Zielstruktur:

- `public/images/hero/`
- `public/images/about/`
- `public/images/services/`
- `public/images/machinery/`
- `public/images/partners/`
- `public/images/careers/`
- `public/images/contact/`
- `public/images/qualifications/`
- `public/images/gallery/`
- `public/images/logos/`
- `public/images/placeholders/`

Geplante Platzhalter:

- Startseite: `hero/home-hero.svg`, `about/company-intro.svg`, `qualifications/*.svg`.
- Leistungen: `services/services-hero.svg`, je Service ein Detailbild.
- Ueber uns: `about/ueber-uns-hero-placeholder.svg`, `about/tristan-busse-placeholder.svg`, `about/arbeitsweise-placeholder.svg`, `about/qualifikationen-placeholder.svg`.
- Maschinenpark: `machinery/maschinenpark-hero-placeholder.svg`, `machinery/hubarbeitsbuehne-placeholder.svg`, `machinery/stubbenfraese-placeholder.svg`, `machinery/allrad-sprinter-placeholder.svg`, `machinery/minibagger-placeholder.svg`, `machinery/heizohack-placeholder.svg`, `machinery/raupenhaecksler-placeholder.svg`, `machinery/haecksler-profi-placeholder.svg`, `machinery/remarc-placeholder.svg`, `machinery/motorsaegen-placeholder.svg`, `machinery/spillwinde-placeholder.svg`, `machinery/verkehrssicherung-placeholder.svg`, `machinery/kleingeraete-placeholder.svg`.
- Partner: `partners/partner-hero-placeholder.svg`, `partners/forstservice-wollbrink-placeholder.svg`.
- Karriere: `careers/karriere-hero-placeholder.svg`, `careers/karriere-team-placeholder.svg`, `careers/karriere-arbeit-placeholder.svg`.
- Kontakt: `contact/kontakt-hero-placeholder.svg`, `contact/kontakt-beratung-placeholder.svg`.

Keine Bilder der alten Website automatisch herunterladen.

## Navigation

Empfohlene Zielstruktur:

- Startseite
- Unternehmen: Ueber uns, Maschinenpark, Partner, Karriere
- Leistungen: Uebersicht und Detailseiten
- Kontakt

Der aktuelle Header unterstuetzt keine Dropdowns und benoetigt nach dem Konsistenz-Pass keinen Dropdown-Zwang. Die robuste Zwischenloesung lautet: Logo fuehrt auf `/`, Hauptnavigation enthaelt `/leistungen`, `/ueber-uns`, `/maschinenpark`, `/partner` und `/karriere`; `/kontakt` ist hervorgehobener Header-CTA. Leistungsdetailseiten markieren `Leistungen` als aktiven Bereich. Rechtsseiten bleiben im Footer.

## Footer

Footer-Inhalte:

- Unternehmensname und Tagline
- Geschaeftsfuehrer Tristan Busse, nach Rechtsfreigabe korrekt formuliert
- Adresse
- Telefon
- E-Mail
- Hauptnavigation
- Impressum und Datenschutz
- optional Instagram-Link nach Bestaetigung

## Qualifikationen

Formal:

- Forstwirtschaftsmeister
- Staatlich gepruefter Fachagrarwirt fuer Baumpflege

Zertifizierungen/Nachweise:

- FLL Baumkontrolleur
- EAC European Tree Worker
- Seilklettertechnik A+B
- PSA-Pruefer fuer Absturzsicherungsmaterial

Lehrgangs-/Ausbilderrollen:

- Ausbilder fuer Brennholzscheine
- Ausbilder fuer AS-Baum I
- Ausbilder fuer AS-Baum II
- Motorsaegen-Lehrgaenge AS-Baum I, AS-Baum II, Brennholzschein
- Carving-Kurse nach Ruecksprache

Mitgliedschaften/Arbeitsweisen:

- Fachverband gepruefter Baumpfleger
- ganzheitliche Baumbetrachtung
- schonende Arbeitsweise
- Seilklettertechnik bei Problembaumfaellungen

Empfehlung: zentraler typisierter Datenbestand, damit Startseite, Ueber-uns-Seite und Leistungsseiten keine widerspruechlichen Qualifikationen hart codieren.

## Partner

- Forstservice Wollbrink
- Zusammenarbeit im Forstservice und in der Holzverarbeitung
- RAL-GZ 224/1 Holzernte
- RAL-GZ 224/2 Holzruecken
- Rueckearbeiten, Brennholz-Aufarbeitung, Brennholz-Verkauf, Wurzelstockfraese

Partnerbeziehung, Zertifizierungen und externe URL vor Veroeffentlichung bestaetigen.

## Maschinenpark

Darstellung mit Einleitung, Kategorien, Maschinenname, Beschreibung, technischen Stichpunkten, Bildplatzhalter und Kontaktabschluss. Vorhandene Komponenten reichen fuer die erste Umsetzung wahrscheinlich aus; eine eigene Maschinen-Komponente erst bei echter Wiederholung und nach Dokumentation.

## Karriere

Karriereinhalte sind zeitkritisch. `/karriere` ist technisch umgesetzt und nutzt `src/content/careers.ts` fuer das pruefpflichtige Stellenprofil `Fachpersonal im Bereich Baumpflege (m/w/d)` sowie Auswahlwerte fuer die vorbereitete Direktbewerbung. Stellenstatus, Arbeitszeit, Anforderungen, Weiterbildung, Bewerbungsadresse, Formular-Backend und Datenschutzfreigabe muessen vor Veroeffentlichung bestaetigt werden.

## Kontakt

Kontaktseite technisch umgesetzt mit direkter Telefon-/E-Mail-Nutzung und vorbereitetem, bewusst deaktiviertem Formular. Pruefpflichtig bleiben Versand, Datenschutz, Erreichbarkeit und Einsatzgebietsgrenzen. Zentrale Inhalte:

- Telefon
- E-Mail
- Adresse
- Ansprechpartner
- 24-Stunden-Service bei Sturmschaeden
- CTA zum Anrufen und Schreiben

Das vorbereitete Formular darf erst nach Versand-, Datenschutz-, Spam-Schutz- und Statusmeldungsstrategie produktiv aktiviert werden.

## SEO-Metadaten

Jede Seite braucht genau einen Title und eine Description. Die technische SEO-Basis ist umgesetzt:

- Canonical-URLs werden zentral in `src/layouts/Layout.astro` aus `src/config/site.ts` erzeugt.
- Open Graph und Twitter/X Card werden zentral im Layout gerendert.
- Favicons, Manifest-Icons und ein vorlaeufiges lokales OG-Bild liegen unter `public/`.
- `robots.txt` und `sitemap.xml` werden als statische Astro-Endpunkte erzeugt.
- Strukturierte Daten werden zentral als `LocalBusiness`-JSON-LD aus bestaetigten Konfigurationsdaten gerendert.

Offen bleiben Redirects von alten URLs, finales Social-Preview-Bild, finale Domain-/Rechts-/Bildfreigabe und ein visueller Browser-Polish-Pass.

## Interne Verlinkung

- Startseite zu Leistungen, Ueber uns, Maschinenpark, Partner, Karriere, Kontakt und wichtigen Detailseiten.
- `/leistungen` zu allen elf Detailseiten.
- Detailseiten zur Uebersicht, verwandten Leistungen und Kontakt.
- Unternehmensseiten untereinander und zu relevanten Leistungen.
- Maschinenpark zu Bodenarbeiten, Hackschnitzeln, Sturmschadenservice und Kontakt.
- Partner zu Brennholz, Hackschnitzeln, Baumfaellungen und Kontakt.

## Externe Verlinkung

Externe Links nur nach Bestaetigung:

- Instagram
- Forstservice Wollbrink
- Zertifizierungs-/Verbandsseiten
- rechtlich relevante Anbieter in Datenschutz nur, wenn im neuen Projekt tatsaechlich eingesetzt

Externe Links spaeter mit sicheren Attributen umsetzen.

## Pruefbeduerftige Aussagen

- aktuelle Stellenangebote
- Maschinenmodelle und technische Leistungsdaten
- Partnerbeziehungen und RAL-Zertifizierungen
- Fachverband, FLL, ETW, SKT, PSA-Pruefer, Ausbilderrollen
- Kursangebote und Carving-Kurse
- Brennholz-/Hackschnitzelverfuegbarkeit, Holzarten, Lieferung, Preise
- 24-Stunden-Notdienst
- Instagram-Link
- Firmierung `Inh.` versus GmbH/Geschaeftsfuehrer
- Register, USt-ID und Rechtstexte
- alte Rechtsaussagen zu BGB/Bundesnaturschutzgesetz/SVLFG
- Hosting, Cookies, Formular, YouTube, Analytics, Karten, Bewerbungen

## Rechtsseiten

Alte Rechtsseiten nicht ungeprueft uebernehmen. Die neue Astro-Website hat einen anderen technischen Stand als die alte WordPress-Website. `/impressum` und `/datenschutz` bleiben bis zur Freigabe noindex und release-blockierend.

## Stand nach Iteration 025

- src/content/services.ts enthaelt die zentrale typisierte Datenquelle fuer genau elf Leistungen.
- src/content/qualifications.ts enthaelt die zentrale typisierte Datenquelle fuer Qualifikationen.
- src/pages/leistungen/[slug].astro generiert die elf Service-Detailseiten statisch ueber getStaticPaths.
- /leistungen verlinkt alle elf Detailseiten aus derselben Datenquelle.
- Die Route /leistungen/24-stunden-sturmschaedenbeseitung wird nicht generiert.
- Rechtsseiten bleiben offen beziehungsweise pruefpflichtig. `/partner`, `/karriere` und `/kontakt` sind technisch umgesetzt, aber inhaltlich pruefpflichtig.


## Stand nach Iteration 026

- `/ueber-uns` ist als statische Astro-Seite umgesetzt.
- Die Seite enthaelt Hero, Unternehmensvorstellung, Unternehmensgeschichte, Arbeitsweise, Zielgruppen, Qualifikationen, Vertrauensbereich und Kontaktabschluss.
- Qualifikationen werden ueber `src/content/qualifications.ts` und `src/components/about/QualificationsList.astro` gerendert.
- Header und Footer verlinken `Ueber uns` auf `/ueber-uns`; der alte Header-Anker `/#ueber-uns` wurde ersetzt.
- Echte Fotos, finale Textfreigabe, Gruendungs-/Umfirmierungsdetails, Ausbilderrollen, Zertifizierungen und Mitgliedschaften bleiben pruefpflichtig.

## Stand nach Iteration 027

- `/maschinenpark` ist als statische Astro-Seite umgesetzt.
- `src/content/machinery.ts` enthaelt den zentralen typisierten Datenbestand fuer 12 dokumentierte Maschinen beziehungsweise Ausruestungsgruppen.
- `src/components/machinery/MachineryGrid.astro` rendert die vollstaendige Maschinenuebersicht nach Kategorien.
- Header und Footer verlinken `Maschinenpark` auf `/maschinenpark`; die flache Navigation bleibt ohne Dropdown.
- Die Ueber-uns-Seite verlinkt im Arbeitsweise-Bereich kurz auf `/maschinenpark`.
- Maschinenmodelle, technische Angaben und echter Bildbestand bleiben vor Veroeffentlichung pruefpflichtig.
## Stand nach Iteration 028

- `/partner` ist als statische Astro-Seite umgesetzt.
- `src/content/partners.ts` enthaelt Forstservice Wollbrink als einzigen dokumentierten Partner.
- Die Seite enthaelt Hero, Einleitung, Partnerdarstellung, Logo-Platzhalter, Zusammenarbeit, RAL-GZ-Hinweise, Leistungsbezug, Vertrauensabschnitt und Kontaktabschluss.
- Header und Footer verlinken `Partner` auf `/partner`; die flache Navigation bleibt ohne Dropdown.
- Es wurde kein externer Link gerendert, weil in der Migrationsmatrix keine bestaetigte externe URL dokumentiert ist.
- Partnerbeziehung, RAL-GZ-Angaben, externe URL, echte Logos und finale Redaktion bleiben pruefpflichtig.
## Stand nach Iteration 029

- `/karriere` ist als statische Astro-Seite umgesetzt.
- `src/content/careers.ts` enthaelt das dokumentierte, pruefpflichtige Stellenprofil `Fachpersonal im Bereich Baumpflege (m/w/d)`.
- Die Seite enthaelt Hero, Einleitung, Arbeitgeberdarstellung, Stellenprofil, Aufgaben, Profilpunkte, Ausbildung/Berufseinstieg, Anforderungen, Arbeitsalltag, Bewerbungsprozess und vorbereitete Direktbewerbungssektion.
- Header und Footer verlinken `Karriere` auf `/karriere`; die flache Navigation bleibt ohne Dropdown.
- Es wurde kein Bewerbungsportal umgesetzt. Die Direktbewerbungssektion enthaelt ein deaktiviertes Formular ohne Backend-Endpunkt, ohne Fake-Upload und mit Kontaktseite sowie E-Mail als Alternativen.
- Stellenstatus, Arbeitszeit, Anforderungen, Weiterbildung, Bewerbungsadresse, Ansprechpartner, Formular-Backend, Datenschutzfreigabe und echte Mitarbeiterfotos bleiben pruefpflichtig.
## Stand nach Iteration 030

- `/kontakt` ist als statische Astro-Seite umgesetzt.
- Die Seite nutzt zentrale Kontaktdaten aus `src/config/site.ts` fuer Telefon, E-Mail, Adresse, Firmierung und Geschaeftsfuehrer.
- `src/components/forms/ContactForm.astro` rendert eine semantische Formularoberflaeche mit Leistungsoptionen aus `src/content/services.ts`.
- Die Online-Uebermittlung ist bewusst deaktiviert, weil kein bestaetigter Versandweg und keine Datenschutzfreigabe dokumentiert sind.
- Header, Footer, Standard-CTA und bestehende Kontakt-CTAs verlinken nun auf `/kontakt` statt auf alte Startseitenanker.
- Erreichbarkeitszeiten, Einsatzgebietsgrenzen, finaler Formular-Empfaenger, technische Uebermittlung und Datenschutzfreigabe bleiben pruefpflichtig.
## Technische Umsetzungsempfehlung

- statisches Astro
- TypeScript strict
- keine neue Dependency
- keine externen Bilder
- typisierte Service-Daten
- statische Dynamic Route `src/pages/leistungen/[slug].astro`
- gemeinsame Detailseiten-Darstellung
- Uebersichtsseite aus denselben Daten
- vorhandene Komponenten zuerst verwenden
- kein CMS, kein Page Builder, keine Section Registry
- Dropdown-Navigation erst spaeter planen

## Implementierungsreihenfolge

1. Content-Datenstruktur fuer Services, Qualifikationen und Service-Detailseitenarchitektur.
2. Alle Leistungsdetailseiten statisch generieren.
3. `/ueber-uns`.
4. `/maschinenpark`.
5. `/partner` - umgesetzt.
6. `/karriere` - umgesetzt.
7. `/kontakt` - umgesetzt.
8. Startseite und `/leistungen` auf vollstaendigen Altumfang ergaenzen.
9. Hauptnavigation und Footer finalisieren.
10. 404, Sitemap, Robots, Canonical, Open Graph und Favicon.
11. Vollstaendiger Link-, Responsive- und Accessibility-Pass.
12. Rechtsseiten und Release-Freigabe.

## Definition of Done

Website technisch und strukturell fertig bedeutet:

- alle geplanten Zielrouten existieren.
- saemtliche relevanten Inhalte der alten Website sind uebernommen.
- alle Bilder haben lokale Platzhalter.
- Navigation und Footer sind vollstaendig.
- alle internen Links funktionieren.
- keine unbeabsichtigten 404.
- jede Seite hat genau ein `h1`.
- jede Seite hat Title und Description.
- responsive Darstellung geprueft.
- Accessibility-Basis geprueft.
- keine Demo-Inhalte.
- keine `example.org`-Werte.
- keine Lorem-ipsum-Texte.
- keine externen Bildabhaengigkeiten.
- keine unnoetigen Client-Skripte.
- `npm run check` erfolgreich.
- `npm run build` erfolgreich.
- `npm run check:placeholders` erfolgreich.
- `npm run check:release` nur noch durch bewusst offene Rechts- oder Contentfreigaben blockiert.




## Stand nach Iteration 031

- Es wurden keine neuen Inhaltsseiten angelegt; die Website baut weiterhin 20 statische Seiten.
- Hauptnavigation: Logo als Startseitenlink, Inhaltslinks `Leistungen`, `Ueber uns`, `Maschinenpark`, `Partner`, `Karriere`, Kontakt als hervorgehobener CTA `Projekt anfragen`.
- Footer: Unternehmensblock, wichtige Inhaltsseiten, Kontaktseite/Telefon/E-Mail/Adresse, Impressum und Datenschutz.
- CTA-Vokabular: `Projekt anfragen`, `Leistungen ansehen`, `Uebersicht ansehen`, `Unternehmen kennenlernen`, `Karriere entdecken`, `Jetzt anrufen`, `E-Mail schreiben`.
- Startseite: kompakter Verweisblock auf Maschinenpark, Partner und Karriere ergaenzt; keine vollstaendige Duplizierung der Unterseiten.
- Interne Linkpruefung ueber `dist` erfolgreich; keine toten internen Seitenlinks gefunden.
- Metadatenpruefung ueber `dist` erfolgreich; alle geprueften Seiten haben eindeutige Title und Descriptions.
- Responsive wurde statisch ueber flexible Layouts, Media Queries und fehlende feste Breiten-/Hoehenrisiken geprueft. Eine visuelle Browserpruefung bleibt fuer den naechsten technischen Pass nachzuholen, weil in dieser Sitzung kein Browser-REPL-Tool verfuegbar war.
- Rechtsseiten bleiben noindex und release-blockierend.
## Stand nach Iteration 032

- Technische SEO-Basis wurde umgesetzt, ohne neue fachliche Inhaltsseiten anzulegen.
- Zentrale Site-URL: `https://www.baumpflege-busse.de` aus `src/config/site.ts`.
- Canonicals, Robots-Metadaten, Open Graph, Twitter/X Card, Theme-Color, Manifest-Link, Favicons und JSON-LD werden zentral in `src/layouts/Layout.astro` gerendert.
- Strukturierte Daten nutzen `LocalBusiness` mit bestaetigten Daten: Name, Legal Name, URL, Telefon, E-Mail, Adresse, Beschreibung, lokales Logo/Icon und lokales OG-Bild. Keine Oeffnungszeiten, Bewertungen, Geo-Koordinaten, Preise oder Social Profiles wurden ergaenzt.
- `/sitemap.xml` enthaelt 18 indexierbare URLs: Startseite, Leistungsuebersicht, elf Leistungsdetailseiten, Ueber uns, Maschinenpark, Partner, Karriere und Kontakt.
- `/impressum`, `/datenschutz` und `/404.html` sind wegen noindex beziehungsweise Fehlerseitenstatus nicht in der Sitemap.
- `/robots.txt` erlaubt Crawling allgemein und verweist auf `https://www.baumpflege-busse.de/sitemap.xml`.
- `/404.html` ist umgesetzt, noindex und nutzt vorhandenes Layout, Header und Footer.
- `public/images/seo/og-default.png` ist ein vorlaeufiges lokales Social-Preview-Bild und vor Veroeffentlichung durch finales Bildmaterial zu ersetzen.
- Favicons und Manifest-Icons liegen lokal unter `public/`.
- Release-Checker prueft nun zusaetzlich technische SEO-Basisdateien und zentrale Layout-Metadaten; aktuelle Release-Blocker bleiben ausschliesslich Impressum und Datenschutz.

## Stand nach Iteration 040

- `/karriere` wurde gestalterisch ueberarbeitet und um eine vorbereitete Direktbewerbungssektion erweitert.
- `src/components/forms/ApplicationForm.astro` rendert eine produktionsnahe, aber deaktivierte Bewerbungsformular-Oberflaeche mit Datei-Uploads.
- `src/styles/components/form.css` buendelt kleine gemeinsame Formularstyles fuer Kontakt- und Bewerbungsformular.
- Es gibt weiterhin keinen Formular-Endpunkt, keine echte Online-Uebermittlung, keine Dateiverarbeitung und keine Erfolgsmeldung.
- Formular-Backend, Upload-Strategie, Datenschutzfreigabe, Bewerbungsadresse und Stellenstatus bleiben vor Veroeffentlichung zu bestaetigen.
