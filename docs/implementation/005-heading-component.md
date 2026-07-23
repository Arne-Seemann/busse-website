# 005: Heading-Komponente

## Ziel

Dieser Schritt implementiert eine kleine, semantisch korrekte und typisierte `Heading`-Komponente. Sie trennt die semantische HTML-Ebene einer Ueberschrift von ihrer visuellen Groesse und kann optional einen kurzen Eyebrow-Text oberhalb der Ueberschrift darstellen.

## Ausgangslage

`Container.astro` und `Section.astro` waren als grundlegende UI-Komponenten vorhanden. Das Designsystem stellte semantische Farb-, Typografie- und Abstandstokens bereit. Eine typisierte Heading-Komponente gab es noch nicht.

## Umsetzung

`src/components/ui/Heading.astro` wurde angelegt. Die Komponente rendert dynamisch `h1` bis `h6` anhand der typisierten `level`-Prop, waehlt eine visuelle Groesse ueber `size` und rendert den Ueberschriftentext ueber den normalen Slot.

Wenn `eyebrow` gesetzt und nicht leer ist, wird vor der Ueberschrift ein neutrales `p`-Element gerendert. Es wird kein zusaetzlicher Wrapper erzeugt.

## Betroffene Dateien

- `src/components/ui/Heading.astro`
- `docs/04-component-guidelines.md`
- `docs/implementation/005-heading-component.md`

## Entscheidungen

`HeadingLevel` und `HeadingSize` bleiben komponentenspezifisch in `Heading.astro`, weil es aktuell keinen zweiten Verbraucher gibt. `src/types/component-variants.ts` wurde nicht vorsorglich erweitert.

Die Komponente bekommt keine freie polymorphe `as`-Prop, keine `title`-Prop, keine Textausrichtungsvarianten, keine individuellen Farb-Props und keine automatische ID.

## Oeffentliche Schnittstelle

```ts
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = "sm" | "md" | "lg" | "xl";

interface Props {
  level?: HeadingLevel;
  size?: HeadingSize;
  eyebrow?: string;
  class?: string;
  eyebrowClass?: string;
}
```

Standardwerte:

- `level = 2`
- `size = "lg"`

Beispiel:

```astro
<Heading level={1} size="xl">
  Professionelle Baumpflege
</Heading>
```

Mit Eyebrow:

```astro
<Heading
  level={2}
  size="lg"
  eyebrow="Unsere Leistungen"
>
  Sicher und fachgerecht
</Heading>
```

Mit Zusatzklasse:

```astro
<Heading level={3} size="sm" class="custom-heading">
  Baumkontrolle
</Heading>
```

## Semantische Ebenen

Unterstuetzt werden ausschliesslich die Ebenen `1` bis `6`. `level` bestimmt die Dokumenthierarchie und darf nicht allein wegen der gewuenschten Optik gewaehlt werden. Eine Seite sollte normalerweise genau eine Hauptueberschrift besitzen.

## Visuelle Groessen

Unterstuetzt werden:

- `sm`: `--font-size-xl`
- `md`: `--font-size-2xl`
- `lg`: `--font-size-3xl`
- `xl`: `--font-size-4xl`

Die visuelle Groesse ist unabhaengig von der semantischen Ebene.

## Eyebrow-Verhalten

Der Eyebrow-Text wird als `p` vor der Ueberschrift gerendert, wenn `eyebrow` gesetzt und nicht leer ist. Er ist selbst keine Ueberschrift und ersetzt keine zugaengliche Ueberschrift. `eyebrowClass` gilt ausschliesslich fuer dieses Eyebrow-Element.

## Verwendete Tokens

Verwendet werden:

- `--font-family-heading`
- `--font-family-body`
- `--font-size-sm`
- `--font-size-xl`
- `--font-size-2xl`
- `--font-size-3xl`
- `--font-size-4xl`
- `--font-weight-semibold`
- `--font-weight-bold`
- `--line-height-tight`
- `--line-height-normal`
- `--color-heading`
- `--color-text-muted`
- `--space-2`

## Barrierefreiheit

`level` bestimmt die Dokumenthierarchie. `size` bestimmt ausschliesslich die visuelle Darstellung. Ueberschriftsebenen muessen semantisch gewaehlt werden. Der Eyebrow-Text ersetzt keine zugaengliche Ueberschrift. Die Komponente setzt keine unnoetigen ARIA-Attribute und erzeugt keine automatische ID.

## Agentenfaehigkeit

Semantische Ebene und visuelle Groesse sind getrennt und deterministisch. Ein spaeterer Agent kann die visuelle Groesse aendern, ohne automatisch die Dokumenthierarchie zu veraendern. Aenderungen an `level` muessen semantisch geprueft werden. Erlaubte Groessen sind begrenzt. Neue Groessen duerfen nicht spontan in einzelnen Seiten erfunden werden. Variantennamen gelten als oeffentliche API.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.

## Offene Punkte

- Es gibt noch keine grundlegende Button- beziehungsweise ButtonLink-Loesung.
- Es gibt noch keine vollstaendigen Block-Header oder Inhaltsbloecke.
- Die Startseite nutzt die neue Heading-Komponente noch nicht, weil keine Demo-Umbauten vorgenommen wurden.

## Naechster Schritt

Als naechster Schritt sollte eine grundlegende `Button`- beziehungsweise `ButtonLink`-Loesung geplant werden. Vor der Implementierung ist zu entscheiden, ob Links und echte Buttons getrennte Komponenten erhalten.
