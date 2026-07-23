# 008: Blueprint-Demostartseite

## Ziel

Dieser Schritt ersetzt die Astro-Starterseite durch eine kleine, responsive Blueprint-Demostartseite. Die Seite nutzt die vorhandenen UI-Primitives erstmals gemeinsam in einem realistischen Seitenaufbau.

## Neue Blueprint-Entscheidung

Das Repository wird ab jetzt als wiederverwendbares Website-Blueprint und technische Demo behandelt. Es ist kein fertiges Kundenprojekt. Demo-Inhalte sind beispielhaft und austauschbar. Branchen- und Kundenspezifika duerfen nicht in generische UI-Komponenten verschoben werden.

## Ausgangslage

`src/pages/index.astro` nutzte die Astro-Starterkomponente `Welcome.astro`. `src/layouts/Layout.astro` enthielt noch keine kleine API fuer Seitentitel und Beschreibung. Die vorhandenen UI-Komponenten waren implementiert, wurden aber noch nicht gemeinsam auf einer Seite eingesetzt.

## Entfernte Starterartefakte

`src/components/Welcome.astro` wurde entfernt, nachdem die Verwendung geprueft wurde. Die Komponente wurde nur von der bisherigen Starterseite importiert.

## Seitenstruktur

Die neue Startseite enthaelt:

- einen hero-artigen Einstiegsabschnitt,
- einen Leistungsabschnitt mit stabiler ID `leistungen`,
- eine dreiteilige Card-Reihe,
- einen Prozessabschnitt mit geordneter Liste,
- einen Abschluss-CTA mit stabiler ID `kontakt`.

## Verwendete Komponenten

Verwendet werden:

- `Section`
- `Heading`
- `ButtonLink`
- `Card`

`Container` wird indirekt ueber `Section` genutzt. `Button` wird nicht kuenstlich verwendet, weil die Seite keine echte Aktion und kein Formular enthaelt.

## Lokale Layoutregeln

Seitenbezogene Styles liegen lokal in `src/pages/index.astro`. Sie steuern nur Zusammensetzung und Layout, zum Beispiel Hero-Inhalt, Aktionsgruppe, Card-Grid, Prozesslayout und CTA-Bereich. Die lokalen Styles duplizieren keine internen Button- oder Card-Varianten.

## Semantische Entscheidungen

Die Seite enthaelt ein echtes `<main>` und genau eine sichtbare `h1`. Weitere Abschnitte nutzen nachvollziehbare `h2`- und `h3`-Strukturen. Navigation innerhalb der Seite erfolgt ueber echte Links. Die Section-IDs `leistungen` und `kontakt` sind stabil gesetzt.

## Responsive Entscheidungen

Hero-Aktionen koennen umbrechen. Die Card-Reihe ist mobil einspaltig, ab mittlerer Breite zweispaltig und ab groesserer Breite dreispaltig. Der Prozessabschnitt ist mobil einspaltig und wird auf groesseren Viewports zweispaltig. Es gibt keine feste Hero-Viewport-Hoehe und keine absichtlich erzeugten horizontalen Scrollbereiche.

## Barrierefreiheit

Die Seite nutzt semantische Sections, native Listen und echte Links. Es werden keine unnoetigen ARIA-Attribute gesetzt. Der CTA- und Leistungsbereich sind ueber stabile IDs fuer Sprunglinks erreichbar. Die sichtbaren Linktexte beschreiben ihren Zweck.

## Agentenfaehigkeit

Die Demoseite zeigt eine gueltige Zusammensetzung der vorhandenen Primitives. Stabile Section-IDs koennen spaeter durch Agenten adressiert werden. Sichtbarer Text ist noch statisch in der Seite hinterlegt und daher nur eine Zwischenstufe.

Die Demoseite dient als Referenz, nicht als unveraenderliches Template. Ein spaeterer Agent darf Inhalte austauschen, soll aber die semantische Hierarchie erhalten. Wiederkehrende Inhaltsmuster sollen erst nach tatsaechlicher Wiederholung in Blocks oder Schemas ueberfuehrt werden. Projektspezifische Angaben duerfen nicht in generische UI-Komponenten verschoben werden.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.
- Der erzeugte HTML-Output wurde technisch auf genau eine `h1`, ein vorhandenes `<main>`, die Section-IDs `leistungen` und `kontakt`, fehlende `undefined`-Klassen und entfernte Starterimporte geprueft.
- Die gebaute CSS-Ausgabe wurde auf offensichtliche doppelte gemeinsame Button-Regeln geprueft.

## Offene Punkte

- Inhalte sind noch statisch in `index.astro` hinterlegt.
- Es gibt noch keine Content Collections oder globalen Unternehmensdaten.
- Header, Navigation, Footer, echte Medien und finales Branding fehlen weiterhin.
- Wiederkehrende Layoutmuster wie vertikale Abstaende, Hero-Struktur oder Card-Grid sind moegliche spaetere Extraktionskandidaten.

## Naechster Schritt

Als naechster Schritt sollten grundlegende globale Unternehmens- und Seitendaten modelliert werden. Das ist vor einem Header oder ersten Blocks sinnvoll, weil die Demoseite jetzt zeigt, welche statischen Texte und Metadaten als naechstes aus der Seite herausgeloest werden sollten.

