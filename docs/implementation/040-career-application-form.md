# Iteration 040 - Karriere-Direktbewerbung und ApplicationForm

## Ausgangslage

Die Karriereseite war als statische Informationsseite umgesetzt. Sie enthielt Hero, Einordnung, Arbeiten-im-Betrieb-Inhalte, ein pruefpflichtiges Stellenprofil, Taetigkeitsfelder, Bewerbungsweg und Kontakt-CTA. Es gab kein Bewerbungsformular und keinen angebundenen Formular-Backenddienst. Der Stellenstatus, Bewerbungsadresse, Anforderungen und Datenschutzfreigabe sind weiterhin pruefpflichtig.

## Designanpassungen der Karriereseite

Die Seite wurde nicht neu gestaltet. Der Hero ist kompakter, die Bildspalte auf Desktop etwas praesenter und die Button-Gruppe enger gesetzt. Section-Padding, Header-Abstaende, FeatureGrid-Karten und Bild/Text-Abstaende wurden lokal beruhigt. Der Hinweis zum Stellenstatus bleibt transparent sichtbar, ist aber kompakter und weniger dominant.

## Neue Prozessdarstellung

Der bisherige Bewerbungsweg wurde als ruhiger dreistufiger Prozess dargestellt:

1. Kurz vorstellen
2. Persoenlich kennenlernen
3. Gemeinsam klaeren, ob es passt

Die Darstellung macht keinen Rueckmeldezeitraum, keine Einladung und keine Stellenzusage.

## Ueberarbeitung des Stellenprofils

Das dokumentierte Profil `Fachpersonal im Bereich Baumpflege (m/w/d)` bleibt unveraendert aus `src/content/careers.ts`. Die Darstellung ist nun zweigeteilt:

- linke Teilflaeche mit Stellenbezeichnung, Statushinweis, Arbeitsmodell nach Ruecksprache, kurzer Einordnung und pruefpflichtigen Punkten
- rechte Teilflaeche mit dokumentierten Aufgaben sowie Qualifikationen und Voraussetzungen

So bleibt der Inhalt vollstaendig, wirkt aber weniger wie ein Datenexport.

## ApplicationForm-Komponente

Neu angelegt wurde `src/components/forms/ApplicationForm.astro`. Die Komponente nutzt eine kleine gemeinsame Formularstyle-Basis aus `src/styles/components/form.css`, die auch `ContactForm.astro` verwendet. Es wurde keine generische Form-Engine und kein Client-JavaScript eingefuehrt.

## Enthaltene Felder

Pflichtfelder:

- Name
- E-Mail-Adresse
- kurze Vorstellung
- Datenschutzbestaetigung

Optionale Felder:

- Telefonnummer
- Wohnort
- gewuenschter Taetigkeitsbereich
- gewuenschtes Arbeitsmodell
- Lebenslauf
- Anschreiben
- weitere Anlagen

Die Auswahlwerte fuer Taetigkeitsbereich und Arbeitsmodell liegen in `src/content/careers.ts`.

## Dateiupload-Konzept

Die Uploadfelder sind sichtbar vorbereitet, werden aber nicht verarbeitet. Lebenslauf und Anschreiben akzeptieren PDF und gaengige Office-Dokumente. Weitere Anlagen akzeptieren PDF und gaengige Bildformate und erlauben mehrere Dateien. Es gibt keine clientseitige Vorschau, keine dauerhafte Speicherung, keinen Upload per `mailto` und keine erfundene Dateigroessenbegrenzung.

## Deaktivierter Zustand

Das Formular besitzt kein `action`-Attribut, kein `formaction` und keinen Backend-Endpunkt. Der Submit-Button ist deaktiviert und ueber den Statushinweis beschrieben. Direkt im Formular werden Kontaktseite und zentrale E-Mail-Adresse als funktionierende Alternativen angeboten.

## Datenschutz- und Accessibility-Aspekte

Das Formular nutzt semantisches `form`, `fieldset`, `legend`, sichtbare Labels, passende `autocomplete`-Werte, `required`, Hilfetexte ueber `aria-describedby`, grosse Label-Flaechen fuer Checkboxen, sichtbare Fokuszustaende und einen klaren nicht nur farblichen Statushinweis. Die Datenschutzbestaetigung verlinkt auf `/datenschutz` und macht transparent, dass aktuell keine tatsaechliche Uebermittlung erfolgt.

## Notwendige Schritte fuer die spaetere Backend-Anbindung

Vor Aktivierung sind noetig:

- bestaetigter Formular-Endpunkt oder freigegebener Formulardienst
- serverseitige Validierung inklusive Dateityp- und Dateigroessenregeln
- sichere Upload-Verarbeitung und Speicherstrategie
- Spam-/Missbrauchsschutz
- finaler Empfaenger beziehungsweise Bewerbungsprozess
- rechtlich freigegebene Datenschutztexte fuer Bewerbungsdaten und Uploads
- klare Fehler-, Erfolgs- und Statusmeldungen nach echter Uebermittlung

## Bewusst nicht implementierte Funktionen

Nicht umgesetzt wurden Fake-POST, Erfolgsmeldung, Dateispeicherung, Upload per E-Mail-Anhang, Drittanbieterformular, Client-JavaScript, Captcha, Bewerbungsportal, konkrete offene Stelle, Gehalt, Benefits, Ansprechpartner, Rueckmeldefrist oder Zusage.

## Responsive-Pruefung

Geprueft wurden die relevanten Layoutregeln fuer 375 px, 768 px, 1024 px und 1440 px statisch anhand der gebauten Ausgabe und der CSS-Breakpoints. Stellenprofil, Prozess, Taetigkeitsfelder und Formular sind mobil einspaltig und wechseln erst ab definierten Breakpoints in mehrspaltige Layouts. Datei-Inputs sind vollbreit bedienbar, Button-Gruppen brechen um. Headless Chrome konnte in dieser Umgebung nicht mit Remote-Debugging-Port gestartet werden; eine echte visuelle Live-Browsermessung war deshalb nicht moeglich.