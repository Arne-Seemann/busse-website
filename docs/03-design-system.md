# Designsystem

## Stand

Das technische Fundament des Designsystems ist angelegt. Die aktuellen Werte sind vorlaeufige, zurueckhaltende Ausgangswerte und stellen noch kein finales Markenbranding dar.

Die Design-Tokens liegen in `src/styles/tokens.css`. Die globale CSS-Baseline liegt in `src/styles/global.css` und importiert die Tokens zentral.

## Benennungsprinzip

Tokens sind semantisch benannt. Komponenten sollen spaeter Rollen wie `--color-primary`, `--color-text-muted` oder `--space-6` verwenden und nicht direkt von konkreten Farbwerten oder projektspezifischen Namen abhaengen.

Konkrete Namen wie `green-700`, `tree-green` oder markenspezifische Farbklassen werden nicht als oeffentliche Komponenten-Schnittstelle verwendet.

## Token-Gruppen

Definiert sind folgende Token-Gruppen:

- Farben: Hintergrund, Oberflaechen, Text, Rahmen, primaere und sekundaere Aktionen, Fokus, Erfolg, Warnung und Fehler.
- Typografie: System-Font-Stacks, Schriftgroessen, Schriftgewichte und Zeilenhoehen.
- Abstaende: eine begrenzte Skala von `--space-1` bis `--space-24`.
- Groessen und Layout: Containerbreiten, Lesebreite und Header-Hoehe.
- Radien: kleine, mittlere, grosse und voll gerundete Radien.
- Schatten: drei zurueckhaltende Schattenstufen.
- Uebergaenge: grundlegende Dauer- und Easing-Tokens ohne konkrete Animationen.

## Farben und Kontrast

Die Farbtokens sind vorlaeufig. Sie sind so gewaehlt, dass normaler Text grundsaetzlich in Richtung WCAG AA geplant wird. Bei jeder spaeteren Markenanpassung muessen relevante Text- und UI-Kontraste erneut geprueft werden.

## Globale CSS-Baseline

`src/styles/global.css` definiert eine kleine Baseline statt eines aggressiven Resets. Enthalten sind:

- `box-sizing: border-box` fuer alle Elemente.
- Standardwerte fuer `body`, Textfarbe, Hintergrund, Schrift und Zeilenhoehe.
- responsive Medien.
- Schriftvererbung fuer Buttons, Inputs, Textareas und Selects.
- Links erben standardmaessig die Textfarbe.
- sinnvoller Zeilenumbruch fuer Ueberschriften und Fliesstext.
- sichtbare `:focus-visible`-Stile.
- Unterstuetzung fuer `prefers-reduced-motion`.
- plattformvertraegliche Schriftglaettung.

Fokusmarkierungen werden nicht global entfernt.

## Verwendung in Komponenten

Neue Komponenten sollen Design-Tokens direkt oder ueber eng begrenzte komponentennahe Styles verwenden. Komponenten duerfen keine konkurrierenden Token-Systeme einfuehren.

Token-Namen gelten als oeffentliche technische Schnittstelle. Das Aendern oder Entfernen bestehender Token-Namen ist eine potenziell brechende Architekturentscheidung und muss dokumentiert werden.

## Section-Varianten

Sections verwenden eine einheitliche Variantensprache, damit Seitenabschnitte kontrolliert kombinierbar bleiben.

### Tone

- `default`: normale Seitenoberflaeche
- `muted`: dezent abgesetzte Flaeche
- `accent`: markenbetonte Flaeche auf Basis von `--color-primary`
- `dark`: dunkle Flaeche auf Basis vorhandener semantischer Tokens

### Spacing

- `compact`: reduzierter vertikaler Abschnittsabstand
- `default`: normaler Abschnittsabstand
- `large`: grosszuegiger Einstieg oder wichtiger Seitenabschnitt

Neue Sections sollen diese Begriffe verwenden und keine parallelen Varianten wie `light`, `highlight`, `big` oder `spacious` einfuehren, wenn sie dasselbe ausdruecken.

## Projektbezogene Richtung Baumpflege Busse

Die erste Kundenfassung nutzt eine ruhige, regionale und fachliche Gestaltung. Die semantischen Farbtokens wurden auf sehr dunkles Waldgruen, gedämpftes Salbeigruen, warme helle Flaechen und zurueckhaltende Rahmen abgestimmt. Der warme Akzent wird sparsam ueber Fokus- und Statusrollen eingesetzt und ersetzt keine eigenstaendige Schmuckfarbe.

Die Typografie bleibt bewusst bei System-Fonts. Ueberschriften sind kraeftig und ruhig gesetzt, Fliesstext bleibt neutral und gut lesbar. Es werden keine externen Fonts geladen.

Oberflaechen verwenden moderate Radien, dezente Schatten und klare Rahmen. Es gibt keine Glas-, Verlauf- oder Dekorformen als zentrales Stilmittel. Echte Bildsprache wird spaeter ueber lokale Medien in `public/images/` ersetzt.
