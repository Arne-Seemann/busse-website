# Iteration 037 - Leistungsseite Design-Polish

## Ziel

Die Leistungsseite wurde nicht neu gestaltet. Der Polish verbessert nur Rhythmus, Kartenhomogenitaet, Linkgewichtung und CTA-Balance. Inhalte, Leistungsdaten, Navigation, Footer, Farben, Typografie, Animationen und Komponentenarchitektur bleiben unveraendert.

## Hero-Anpassungen

Der Hero bleibt strukturell unveraendert. Fuer einen fluessigeren Einstieg wurde die Hero-Section auf das vorhandene Standard-Spacing gesetzt. Bild/Text-Gewichtung und Buttonstruktur bleiben aus der bestehenden Hero-Komponente erhalten.

## Grid-Anpassungen

Die Hauptleistungen bleiben als erstes und staerkeres Grid sichtbar. Die Section-Abstaende zwischen Hero, Hauptleistungen und ergaenzenden Leistungen wurden minimal kompakter gesetzt. Die ergaenzenden Leistungen erhielten eine eigene stabile Section-ID fuer lokale Karten- und Linkanpassungen.

## Kartenoptimierungen

Die Hauptleistungskarten erhalten eine ruhigere Mindesthoehe ab groesseren Viewports, damit die Karten innerhalb der Reihen homogener wirken. Die ergaenzenden Leistungskarten sind lokal etwas kompakter, mit kleineren Ueberschriften und reduzierterem Padding. Der Abstand zwischen Titel, Beschreibung und Link wurde lokal ruhiger gesetzt.

## Linkgewichtung

Die Kartenlinks `Mehr zu ...` bleiben klar klickbar, wirken aber auf der Leistungsseite etwas dezenter: kleinere Schriftstufe, feinere Unterstreichung und leicht zurueckgenommene Linkfarbe auf Basis vorhandener Tokens.

## Weissraum und Lesefluss

Die Uebergaenge Hero zu Hauptleistungen, Hauptleistungen zu ergaenzenden Leistungen und ergaenzende Leistungen zu Kontakt sind minimal kompakter. Der Lesefluss bleibt ruhig und die Hauptleistungen behalten visuell Vorrang vor den ergaenzenden Angeboten.

## CTA

Der Kontaktabschluss bleibt strukturell unveraendert. Lokale Abstaende im Inhalt und zwischen Text und Buttonzeile wurden leicht reduziert, damit der CTA vertikal ausgewogener wirkt.

## Bewusst unveraendert

Unveraendert bleiben alle Texte, Leistungsdaten, Detailseitenlinks, CTA-Ziele, Navigation, Footer, globale Komponenten, Farben, Typografie, Bilder, Animationen und externe Abhaengigkeiten.

## Responsive-Pruefung

Geprueft wurde `/leistungen` bei 375 px, 768 px, 1024 px und 1440 px mit lokalem Headless Chrome. Ergebnis: kein horizontaler Overflow. Hero, Hauptleistungsgrid, ergaenzendes Grid und Kontaktbuttons brechen kontrolliert um.
