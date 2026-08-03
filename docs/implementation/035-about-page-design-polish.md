# Iteration 035 - Ueber-uns Design-Polish

## Ziel

Die Ueber-uns-Seite wurde nicht neu gestaltet. Der Polish reduziert die Dominanz gleichartiger Karten, staerkt den zeitlichen Verlauf der Unternehmensgeschichte und macht die lange Seite abwechslungsreicher lesbar. Inhalte, Datenquellen, Navigation, Farben, Typografie, Bilder und technische Architektur bleiben unveraendert.

## Angepasste Bereiche

Angepasst wurden Unternehmensabschnitt, Timeline, Zielgruppen, Qualifikationsbereich, Vertrauensbereich und lokale Rhythmusregeln der Ueber-uns-Seite. Hero und Anspruchsabschnitt wurden nur ueber bestehende Proportionen und lokale Abstaende geprueft beziehungsweise fein abgestimmt.

## Ersetzte oder zusammengefasste Karten

- Die vier Timeline-Karten wurden durch eine semantische Verlaufsliste mit Markern und Verbindungslinie ersetzt.
- Die neun Qualifikations-Einzelkarten wurden zu vier gruppierten Qualifikationsbereichen zusammengefuehrt. Die einzelnen Qualifikationen bleiben als Listeneintraege erhalten.
- Der Vertrauensbereich wurde von einem Vierer-FeatureGrid in eine kompakte zweispaltige Liste mit dezenten Markern und Trennlinien ueberfuehrt.
- Die Zielgruppenkarten bleiben als FeatureGrid erhalten, wurden aber lokal kompakter gesetzt.

## Qualifikationsbereich

`src/content/qualifications.ts` bleibt die unveraenderte Datenquelle. `QualificationsList` rendert weiterhin alle Kategorien und alle Qualifikationen, aber nicht mehr jede Qualifikation als eigene Card. Stattdessen strukturieren Gruppenueberschriften die Bereiche Abschluesse, Zertifizierungen, Lehrgangsqualifikationen sowie Pruefer- und Ausbilderrollen. Hinweise zur Bestaetigung bleiben direkt am jeweiligen Eintrag sichtbar.

## Timeline-Bereich

Die Unternehmensgeschichte wird weiterhin als geordnete Liste ausgegeben. Visuell entsteht nun mobil eine vertikale Linie mit Markern; ab Tablet/Desktop werden die Stationen in einem ruhigen zweispaltigen Verlauf mit Linienanfang und Zeitpunkten dargestellt. Es wurden keine Animationen und keine neue Timeline-Komponente eingefuehrt.

## Seitenrhythmus

Die Seite nutzt nun weniger wiederholte Kartenraster direkt hintereinander. Bild/Text, Verlauf, FeatureGrid, kompakte Karten, gruppierte Listen, Vertrauensliste und abschliessende Kontaktaufforderung wechseln sich klarer ab. Die Abschnittsabstaende bleiben innerhalb der bestehenden Section-Sprache.

## Bewusst unveraendert

Unveraendert bleiben Inhalte, Qualifikationsdaten, Zielgruppen, Vertrauensaussagen, CTAs, Navigation, Header, Footer, Farben, Typografie, globale Card-Architektur, Bildquellen, Animationen und externe Abhaengigkeiten.

## Responsive-Pruefung

Geprueft wurde `/ueber-uns` bei 375 px, 768 px, 1024 px und 1440 px mit lokalem Headless Chrome. Ergebnis: kein horizontaler Overflow. Hero, Timeline, Zielgruppenkarten, Qualifikationsgruppen, Vertrauensliste und Kontaktbuttons brechen kontrolliert um. Alle neun Qualifikationseintraege wurden in der Messung gefunden.

## Offene Punkte mit echten Fotos

Mit echten Bildern sollten Hero-Bildgewicht, Bildausschnitt im Unternehmensabschnitt, Bild/Text-Balance im Anspruchsabschnitt und die Wirkung des Qualifikationsbildes neben den gruppierten Listen erneut im Browser bewertet werden.
