# Inhaltsmodell


## Aktuell implementierter Stand

Aktuell implementiert ist eine globale, validierte Website-Konfiguration. Sie ist die Quelle der Wahrheit fuer grundlegende Website-Metadaten, Unternehmensidentitaet, Kontaktmoeglichkeiten, Hauptnavigation und Standard-Call-to-Action.

Die konkrete Blueprint-Konfiguration liegt in `src/config/site.ts` und wird beim Import ueber das Schema aus `src/schemas/site-config.ts` validiert.


## Globale Website-Konfiguration

Die globale Konfiguration umfasst:

- `site`: Name, optionaler Kurzname, Beschreibung, Locale und optionale absolute Website-URL.
- `business`: optionale rechtliche Bezeichnung und optionale Tagline.
- `contact`: E-Mail-Adresse, Telefonnummer und optionale Anzeigenummer.
- `address`: optionale oeffentliche Adresse, falls ein abgeleitetes Projekt sie benoetigt.
- `navigation`: einfache Liste aus Label und Ziel.
- `defaultCta`: Standard-Call-to-Action mit Label und Ziel.

Die aktuellen Werte sind neutrale Blueprint-Platzhalter und muessen beim Ableiten eines Kundenprojekts ersetzt werden.


## Validierung und Typen

Zod ist die Validierungsquelle. Der TypeScript-Typ `SiteConfig` wird mit `z.infer<typeof siteConfigSchema>` aus dem Schema abgeleitet. Es gibt kein manuell dupliziertes Interface fuer dieselbe Datenform.

Die Validierung stellt unter anderem sicher, dass sichtbare Texte nach dem Trimmen nicht leer sind, E-Mail-Adressen gueltig sind, Telefonnummern als Strings behandelt werden, Navigation und Standard-CTA gueltige Labels und Ziele besitzen und die Locale plausibel ist.


## Linkziele

Interne Ziele wie `/`, `#leistungen` oder `/kontakt` sind erlaubt. Externe HTTP(S)-URLs sowie `mailto:`- und `tel:`-Ziele sind ebenfalls erlaubt. Navigationseintraege sind strukturierte Daten und keine freie HTML-Zeichenkette.


## Abgrenzung zu Seiteninhalten

Globale Angaben gehoeren in die Konfiguration. Seitenbezogene Inhalte bleiben vorerst in den jeweiligen Seiten, solange noch kein tatsaechlicher Bedarf fuer ein allgemeines Seitenmodell besteht.

Zurzeit bleiben insbesondere Hauptueberschriften, Einleitungstexte, Card-Inhalte, Prozessschritte und Abschnittsueberschriften der Demostartseite in `src/pages/index.astro`.



## Nutzung im globalen Seitenrahmen

Header und Footer verbrauchen die globale Konfiguration direkt. Der Header nutzt Marke, Hauptnavigation und Standard-CTA. Der Footer nutzt Marke, Beschreibung beziehungsweise Tagline, Hauptnavigation, Kontaktinformationen und optionale Adressdaten.

Kontaktwerte duerfen nicht direkt im Footer-Markup dupliziert werden. E-Mail und Telefon werden aus `siteConfig.contact` abgeleitet. Die Adresse wird nur ausgegeben, wenn `siteConfig.address` vorhanden ist.

Die Footer-Links zu `/impressum` und `/datenschutz` fuehren auf technische Blueprint-Platzhalterseiten. Echte Rechtstexte sind aktuell nicht implementiert und muessen vor einer Veroeffentlichung eines Kundenprojekts ergaenzt werden.


## Rechtstexte als projektspezifische Seiteninhalte

Rechtstexte gehoeren nicht in die globale Site-Konfiguration. Sie sind projektspezifische Seiteninhalte und muessen auf Basis gepruefter Unternehmens-, Projekt- und Dienstedaten erstellt werden.

Technische und externe Dienste bestimmen Teile der Datenschutzerklaerung. Es duerfen nur tatsaechlich eingesetzte Funktionen und Dienste beschrieben werden. Die aktuellen Blueprint-Platzhalter sind keine Inhaltsquelle fuer produktive Projekte und bleiben bis zur Freigabe mit `noindex` versehen.

## Oeffentliche und geheime Konfiguration

Die globale Konfigurationsdatei ist oeffentlich und kann in den statischen Build einfliessen. Dort duerfen keine Geheimnisse abgelegt werden: keine API-Keys, Tokens, privaten Zugangsdaten, CMS-Zugangsdaten oder internen nicht oeffentlichen Kontaktadressen.

Geheime Werte gehoeren spaeter in eine gesonderte, nicht oeffentlich ausgelieferte Konfigurations- oder Umgebungsvariablenstruktur. Eine solche Struktur ist aktuell nicht implementiert.


## Geplante Inhaltsarten

Weitere Inhaltsarten sind noch nicht implementiert. Spaeter koennen unter anderem Seiten, Leistungen, Projekte beziehungsweise Referenzen, Standorte, FAQs, Bewertungen und Medien strukturiert abgebildet werden.


## Seiten und Bloecke

Seiten sollen spaeter aus strukturierten Inhaltsbloecken bestehen koennen. Seiten und Bloecke sollen stabile IDs erhalten, damit spaetere Agentenoperationen einzelne Inhalte verlaesslich referenzieren und veraendern koennen.

IDs sollen unabhaengig von sichtbaren Ueberschriften oder Reihenfolgen sein. Sichtbare Texte duerfen sich aendern, ohne dass technische Referenzen brechen.


## Medien

Medien sollen spaeter deterministisch abgelegt und mit beschreibenden Metadaten verbunden werden. Dazu gehoeren unter anderem Dateipfade, Alternativtexte, Bildzwecke und moegliche Einsatzorte.

## Initialisierungseingabe

Das Schema fuer spaetere Projektinitialisierungen liegt getrennt vom produktiven Inhaltsmodell in `src/schemas/project-initialization.ts`. Es kombiniert Projektmetadaten unter `project` mit der vollstaendigen globalen Website-Konfiguration unter `siteConfig`.

`siteConfig` verwendet weiterhin das produktive `siteConfigSchema`. Initialisierungsfelder wie `project.packageName` werden nicht in das Site-Schema aufgenommen, weil sie keine oeffentlichen Website-Inhalte sind.

Rechtstexte, Datenschutzbewertungen, redaktionelle Seitentexte, Medien, Branding-Werte und Geheimnisse gehoeren nicht in die Initialisierungseingabe. Eine erfolgreiche Eingabevalidierung ist nur eine technische Vorpruefung und ersetzt weder Repository-Validierung noch Release-Check oder menschliche Freigabe.

## Aktualisierung 043: generalisierte Site-Config

Die Site-Config ist jetzt streng validiert und modelliert neben Site-, SEO-, Kontakt-, Adress-, Navigations- und CTA-Daten auch Header-, Footer- und vorhandene Feature-Konfiguration. Kontakt erfordert mindestens E-Mail oder Telefon; Business-Daten und Structured Data sind optional.

Manifest-Daten sind Teil von `siteConfig.seo.manifest`, damit Web-App-Metadaten, Theme-Color und Iconpfade nicht in Endpunkten dupliziert werden.
