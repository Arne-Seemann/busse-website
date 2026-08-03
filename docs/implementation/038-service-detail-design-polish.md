# Iteration 038 - Leistungsdetailseiten Design-Polish

## Ziel

Die elf Leistungsdetailseiten wurden nicht neu gestaltet. Der Polish erfolgt zentral ueber die gemeinsame Detailroute, die vorhandene Hero-Komponente und `ServiceContent`. Inhalte, Leistungsdaten, Texte, Navigation, Footer, Farben, Typografie, Animationen und Komponentenstruktur bleiben unveraendert.

## Hero

Die Leistungsdetailroute setzt den gemeinsamen Hero nun mit Standard- statt Large-Spacing ein. Zusaetzlich erhaelt der Hero eine optionale, nur auf Detailseiten gesetzte Klasse. Darueber werden Bild- und Textspalte auf grossen Viewports etwas staerker zugunsten des Bildes gewichtet, der Spaltenabstand reduziert und die Button-Gruppe enger, aber weiterhin gut lesbar zusammengehalten.

## Einleitung

Die Einleitungssection wurde auf kompaktes Section-Spacing gesetzt. Der Abstand zwischen Hero, Introtext und `Auf einen Blick` faellt dadurch ruhiger und kuerzer aus, ohne dass die Einordnung gequetscht wirkt.

## Auf einen Blick

Die Infobox bleibt eine Card und damit klarer Orientierungspunkt. Lokal angepasst wurden maximale Breite, dezente Randhervorhebung mit vorhandener Gruen-/Border-Farbwelt, Innenabstand, Listenabstand, Markerfarbe und Zeilenhoehe.

## Inhaltsbereiche

Die wiederkehrenden Content-Sections nutzen kompakteres Padding. Textbloecke erhalten eine begrenztere Lesebreite, Fliesstextgruppen etwas geringere Abstaende und Bild/Text-Bloecke einen etwas engeren Spaltenrhythmus. Die hellgruenen Abschnitte wirken dadurch weniger leer, behalten aber die bestehende ruhige Abschnittssprache.

## Listen

Listen in Highlight- und Leistungslisten wurden lokal vereinheitlicht. Einzuege bleiben klassisch, die Abstaende zwischen Punkten sind etwas kompakter und die Zeilenhoehe wurde leicht beruhigt.

## Related Cards

Die Karten `Weitere passende Themen` bleiben strukturell unveraendert. Lokal wurden Grid-Abstand, Card-Innenrhythmus, Beschreibung-Link-Abstand, Linkgewichtung und eine moderate Mindesthoehe ab Tabletbreite angepasst, damit die Karten homogener wirken.

## CTA

Der gemeinsame Kontaktabschluss nutzt nun Standard-Spacing statt Large-Spacing. Textbreite und Buttonabstaende wurden lokal begrenzt, damit der CTA kompakter und vertikal ausgewogener wirkt, ohne an Deutlichkeit zu verlieren.

## Globale Auswirkungen

Alle elf Leistungsdetailseiten profitieren automatisch von denselben Anpassungen, weil sie ueber `/leistungen/[slug]` und `ServiceContent` gerendert werden. Andere Seiten erhalten nur die harmlose optionale Hero-Klassen-Prop; ohne gesetzte Klasse bleibt deren Hero-Darstellung unveraendert.

## Responsive-Pruefung

Geprueft wurden die zentralen Breakpoints und CSS-Regeln fuer 375 px, 768 px, 1024 px und 1440 px. Die generierten elf Detailseiten wurden nach dem Build statisch auf Hero-Klasse, Intro-, Content-, Related- und CTA-Struktur sowie auf auffaellige `undefined`-/`null`-/Doppelencoding-Ausgaben geprueft. Headless Chrome und Edge konnten in dieser Umgebung nicht mit Remote-Debugging-Port gestartet werden; eine echte visuelle Live-Browsermessung war deshalb nicht moeglich.

## Bewusst unveraendert

Unveraendert bleiben alle Inhalte und Texte, Leistungsdaten, Related-Service-Zuordnungen, Bilder, Bildplatzhalter, Navigation, Footer, globale Card-Architektur, Button-Komponente, Farben, Typografieskala und Animationen.

## Offene Punkte

Mit echten Fotos sollten Hero-Bildgewicht, Bildausschnitte, das Zusammenspiel der hellgruenen Content-Abschnitte mit realen Motiven und die Related-Card-Hoehen erneut im Browser bewertet werden.
