# Komponentenrichtlinien

## Ebenen

`src/components/ui/` enthaelt kleine, generische Grundbausteine. Dazu koennen auch einfache Layout-Primitives wie `Container` oder `Section` gehoeren, solange sie keine globale Seitenstruktur, Navigation oder konkrete Inhaltslayouts verantworten. Diese Komponenten sollen moeglichst projektneutral benannt und breit wiederverwendbar sein.

`src/components/layout/` enthaelt Komponenten fuer globale Seitenstruktur und wiederkehrende Layoutbereiche.

`src/components/forms/` enthaelt Formulare, Formularfelder und formularbezogene Status- oder Fehlerelemente.

`src/components/blocks/` enthaelt groessere, redaktionell einsetzbare Inhaltsbereiche. Blocks koennen UI-, Layout- und Form-Komponenten kombinieren.

## Verantwortlichkeiten

Komponenten sollen klar begrenzte Verantwortlichkeiten haben. Eine Komponente soll einen nachvollziehbaren Zweck erfuellen und nicht mehrere fachlich getrennte Aufgaben vermischen.

Layout-Komponenten organisieren wiederkehrende Seitenbereiche. Navigation wird aus strukturierten Daten gerendert; native Links bleiben Links und werden nicht allein aus optischen Gruenden als Buttons umgesetzt. Mobile Navigation darf ohne funktionsfaehige Interaktion nicht versteckt werden. Optionale Daten wie Adressen werden nur gerendert, wenn sie vorhanden sind. Kontaktwerte werden als native `mailto:`- und `tel:`-Links ausgegeben. Reine Gruppenbezeichnungen in globalen Bereichen muessen nicht als Ueberschriften modelliert werden, wenn sie keine eigene Seitenhierarchie ausdruecken.

Allgemein nutzbare Komponenten sollen nicht projektspezifisch benannt werden. Projektspezifische Inhalte werden ueber Daten, Props oder Slots uebergeben.

## Varianten und Props

Varianten sollen als begrenzte, typisierte Werte umgesetzt werden. Eine Komponente soll nicht vorsorglich mit sehr vielen Props ueberladen werden. Neue Props brauchen einen konkreten fachlichen oder gestalterischen Bedarf.

Props werden klar typisiert. Fuer wiederkehrende Datenformen sollen gemeinsame Typen oder Schemas verwendet werden.

Semantik und visuelle Darstellung sollen getrennt modelliert werden, wenn beide fachlich unabhaengig sind. Beispielsweise darf eine Ueberschriftsebene nicht allein wegen der gewuenschten Schriftgroesse gewaehlt werden.

Aktionen und Navigation werden semantisch getrennt: echte Aktionen verwenden `button`, Navigation verwendet `a`. Visuell gleiche Varianten duerfen diese HTML-Semantik nicht vermischen.

Generische UI-Komponenten stellen Struktur und visuelle Regeln bereit. Inhaltsbezogene Props gehoeren in spezifische Komponenten oder Blocks; eine generische Card erhaelt daher keine Props wie Titel, Bild oder CTA.

## Semantik und Barrierefreiheit

Semantisches HTML und Barrierefreiheit sind verpflichtend. Komponenten muessen sinnvolle Elemente, Tastaturbedienbarkeit, Fokuszustaende und bei Bedarf ARIA-Attribute beruecksichtigen.

## Client-JavaScript

Astro-Komponenten sind der Standard. Client-JavaScript und Framework-Komponenten werden nur eingesetzt, wenn echte clientseitige Interaktivitaet erforderlich ist.
