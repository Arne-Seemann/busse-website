# Projektueberblick


## Zweck des Blueprints

Dieses Repository ist ein wiederverwendbares Website-Blueprint fuer professionelle, contentgetriebene Websites. Es stellt eine technische Grundlage bereit, die fuer neue Website-Projekte geklont und projektspezifisch angepasst werden kann.

Das Blueprint ist kein fertiges Kundenprojekt und enthaelt keine verbindlichen Unternehmensdaten, keine finalen Markenwerte und keine branchenspezifische Architektur.


## Referenz- und Demoseite

Die Startseite dient als Referenz- beziehungsweise Demoseite. Sie zeigt, wie die vorhandenen UI-Primitives semantisch, responsiv und visuell konsistent zusammengesetzt werden koennen.

Demo-Inhalte duerfen realistisch wirken, bleiben aber austauschbar. Sie duerfen keine feste Architekturabhaengigkeit zu einer bestimmten Branche oder einem bestimmten Unternehmen erzeugen.


## Zielgruppe

Primaere Zielgruppen dieses Repositories sind Entwicklerinnen, Entwickler, Projektverantwortliche und spaetere Automatisierungsagenten, die eine robuste Grundlage fuer kleine bis mittlere Unternehmens- oder Dienstleistungswebsites benoetigen.

Die daraus abgeleiteten Websites koennen sich spaeter an konkrete Kundengruppen richten, zum Beispiel lokale Dienstleistungsbetriebe, Organisationen oder andere contentgetriebene Anbieter.


## Aktueller Projektumfang

Der aktuelle Umfang umfasst Projektstruktur, Dokumentation, Designsystem-Fundament, grundlegende UI-Komponenten und eine kleine Blueprint-Demostartseite. Content Collections, projektspezifische Inhalte, Medien, echte Unternehmensdaten, veroeffentlichungsfertige Rechtsseiten und finales Branding sind noch nicht umgesetzt.


## Projektspezifische Anpassungen

Neue Projekte sollen aus diesem Repository abgeleitet werden. Projektspezifische Anpassungen umfassen spaeter mindestens:

- Branding
- Inhalte
- Medien
- Unternehmensdaten
- SEO-Metadaten
- rechtliche Seiten und Kontaktwege

Branchen- und Kundenspezifika gehoeren nicht in generische UI-Komponenten. Spezifische Komponenten oder Blocks entstehen nur bei tatsaechlichem Bedarf.




## Initialisierung neuer Kundenprojekte

Das Blueprint besitzt mit `docs/initialization.md` einen definierten Initialisierungsprozess fuer abgeleitete Kundenprojekte. Die technische Initialisierung ersetzt zentrale Blueprint-Werte und prueft das Ergebnis, ist aber von der Veroeffentlichungsfreigabe getrennt.

Ein Projekt gilt erst als veroeffentlichungsbereit, wenn auch redaktionelle Inhalte, Rechtstexte, Platzhalterpruefung, menschliche Freigaben und Deployment-spezifische Anforderungen abgeschlossen sind.
## Platzhalterpruefung

Das Blueprint enthaelt einen automatisierten Pruefmechanismus fuer bekannte technische Platzhalter. `npm run check:placeholders` zeigt gefundene Blueprint-Werte im Informationsmodus an. `npm run check:release` behandelt veroeffentlichungskritische Platzhalter als Fehler und darf im unveraenderten Blueprint aktuell fehlschlagen.

Die Pruefung ersetzt keine inhaltliche, rechtliche oder technische Freigabe. Sie zeigt nur bekannte technische Platzhalter, die vor einer Kundenversion kontrolliert ersetzt oder freigegeben werden muessen.

## Rechtliche Platzhalterseiten

Das Blueprint enthaelt technische Platzhalterrouten fuer `/impressum` und `/datenschutz`, damit die Footer-Links auf gueltige interne Seiten fuehren. Diese Seiten sind nicht veroeffentlichungsfertig und duerfen nicht als Rechtsvorlagen verstanden werden.

Beim Ableiten eines Kundenprojekts muessen die Platzhalter durch projektspezifische, gepruefte und freigegebene Rechtstexte ersetzt werden. Die erforderlichen Inhalte haengen vom Unternehmen, Standort, Funktionsumfang und den eingesetzten Diensten ab.

## Zukuenftige Agentenvision

Spaeter soll ein agentenbasiertes Verwaltungssystem ergaenzt werden. Dieses System soll Aenderungswuensche ueber eine Chat-Oberflaeche entgegennehmen, die betroffenen Inhalte und Dateien identifizieren, Aenderungen in einem Git-Branch umsetzen, eine Preview erzeugen und erst nach menschlicher Freigabe veroeffentlichen.


## Abgrenzung

Die oeffentliche Website-Basis und das spaetere Agentensystem sind bewusst getrennt. Das Blueprint wird so strukturiert, dass Inhalte, Medien, Schemas und Komponenten automatisiert bearbeitbar werden. Das Agentensystem selbst wird aktuell nicht implementiert.

## Beispiel-Eingabe fuer Initialisierung

Das Repository enthaelt mit `project-input.example.json` eine neutrale, validierbare Beispielstruktur fuer den dateibasierten Projektinitialisierer. Sie dient nur als technische Referenz. Konkrete Projektdaten muessen in einer eigenen Arbeitskopie ersetzt und geprueft werden.
