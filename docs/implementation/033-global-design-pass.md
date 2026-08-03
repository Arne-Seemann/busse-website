# Iteration 033 - Globaler Design-Pass

## Ziel

Die bestehende Website wurde nicht neu gestaltet, sondern visuell an die aktiven Design Principles aus `design_principals.md` angeglichen. Es entstanden keine neuen Inhaltsseiten, keine neuen Features und keine neuen Komponenten.

## Gepruefte Design Principles

Geprueft wurden Markencharakter, weniger aber groesser, Weissraum, visuelle Hierarchie, Bilder schaffen Vertrauen, Typografie, CTA-System, Karten, Farben, Seitenaufbau, Konsistenz, Animation, Mobile First, Vertrauen vor Aufmerksamkeit und die Entscheidungsprioritaeten.

## Umgesetzte Anpassungen

- Weissraum: Abschnittsabstaende in `Section.astro` kompakter und gleichmaessiger gesetzt.
- Hero: Hero-Gaps reduziert, Beschreibungstext etwas ruhiger gesetzt und Hero-Bilder ueber breiteres Spaltenverhaeltnis und Schatten praesenter gemacht.
- Visuelle Hierarchie: Fliesstexte in zentralen Sections gegenueber Headlines leicht zurueckgenommen.
- Bilder: `Hero`, `ImageText` und Service-Bild-Text-Bloecke nutzen stabilere, praesentere Bildverhaeltnisse mit `object-fit: cover`.
- Karten: `Card.astro` nutzt einheitlichere Schatten, responsives Padding und dezenteres Hover-Feedback.
- CTAs: `button.css` vereinheitlicht Radius, Zeilenhoehe und kleine Buttonhoehe fuer ruhigere Buttonwirkung.
- FeatureGrid: Karten sind interaktiv markiert und nutzen dieselbe dezente Hover-Sprache.
- Navigation und Footer: kleine Abstandsanpassungen ohne strukturelle Aenderung.
- Lokale Seitenstyles: wiederkehrende grosse Gaps und lokale Schatten wurden behutsam an die zentrale Karten- und Rhythmussprache angeglichen.

## Bewusst Unveraendert

- Keine neuen Farben und keine neue Typografieskala.
- Keine neue Schriftart und keine externen Fonts.
- Keine neue Navigation, kein Dropdown und keine neue Footer-Struktur.
- Keine neuen Komponenten, Sections oder Inhaltsbereiche.
- Keine Animationserweiterung; Hover bleibt dezent.
- Keine echten Bilder oder neuen Bildinhalte.
- Keine rechtlichen Inhalte oder Release-Freigaben.

## Offenes Browser-Feedback

Folgende Punkte sollten im spaeteren Browser-Polish-Pass visuell geprueft werden:

- Hero-Bildpraesenz bei 375 px, 768 px, 1024 px und 1440 px.
- Ob die kompakteren Section-Abstaende auf langen Leistungsdetailseiten weiterhin ruhig wirken.
- Kartenhoehen und Hoverwirkung in FeatureGrid, Maschinenpark und Related Services.
- CTA-Zeilenumbruch und Buttonbreite auf kleinen Viewports.
- Footer-Lesbarkeit und Header-Breite bei 1024 px.
- Wirkung der SVG-Platzhalter im neuen groesseren Bildverhaeltnis.

## Technische Pruefungen

`npm run check` wurde waehrend der Umsetzung erfolgreich ausgefuehrt. Nach Dokumentationsabschluss wurden die vollstaendigen Pflichtpruefungen erneut ausgefuehrt.
## Browser-Review-Korrektur Desktop

Nach dem ersten Desktop-Browser-Review wurden die bestehenden Designentscheidungen nicht neu ausgerichtet, sondern gezielt korrigiert:

- Inhaltsbreite: Die zentralen Container-Tokens wurden moderat erweitert. `--container-xl` nutzt nun etwa 12,5 Prozent mehr Breite, `--container-lg` und `--container-md` wurden passend mitgezogen. Header, Hero, Sections und Footer bleiben dadurch auf derselben Hauptachse.
- Kleine Typografiestufen: `--font-size-xs` und `--font-size-sm` wurden leicht angehoben. Navigation, Eyebrows, Notdienst-Hinweis, Karten-Nebeninformationen und Footer wirken dadurch auf Desktop lesbarer, ohne die Headline-Skala zu veraendern.
- Leistungskarten: `FeatureGrid` entfernt Listenmarker jetzt auch auf Item-Ebene robust. Semantik als Liste bleibt erhalten, die sichtbare dekorative Einrueckung entfaellt.
- Hero: Die kompakte Hoehe bleibt erhalten. Auf grossen Viewports nutzt die Bildspalte etwas mehr Raum, die Textspalte wurde moderat verbreitert und der Zwischenraum reduziert.
- Karten: Card-Padding und FeatureGrid-Kartentitel wurden etwas selbstbewusster gesetzt. Schatten und Hover bleiben ruhig und unveraendert dezent.
- Sichtbare deutsche Texte: Eindeutig sichtbare ASCII-Umschreibungen deutscher Umlaute wurden in Content-, Seiten-, Komponenten- und Konfigurationsstrings korrigiert. URL-Slugs, Dateinamen, technische IDs und E-Mail-Adressen wurden nicht veraendert.

Weiterhin offen fuer den spaeteren Browser-Polish bleiben die visuelle Bewertung auf mehreren Desktopbreiten, Kartenhoehen in langen Grids, Hero-Bildwirkung mit echten Fotos und die mobile Wirkung der breiteren Desktop-Achse.