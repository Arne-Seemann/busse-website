# 004: Section-Komponente

## Ziel

Dieser Schritt implementiert eine kleine, wiederverwendbare `Section`-Komponente fuer semantische Seitenabschnitte mit konsistenten vertikalen Abstaenden, begrenzten Hintergrundvarianten und optionalem internem Container.

## Ausgangslage

`Container.astro` war als grundlegende UI-Komponente vorhanden und nutzte die Container- und Abstandstokens aus `src/styles/tokens.css`. Ein regulaeres Typecheck-Script war eingerichtet. Eine `Section`-Komponente gab es noch nicht.

## Umsetzung

`src/components/ui/Section.astro` wurde angelegt. Die Komponente rendert immer ein echtes `<section>`, gibt eine optionale `id` unveraendert weiter, bildet `spacing` und `background` ueber strikt typisierte Varianten auf CSS-Klassen ab und rendert ihren Slot wahlweise direkt oder innerhalb von `Container`.

Der gemeinsam genutzte `ContainerSize`-Typ wurde nach `src/types/component-variants.ts` verschoben und wird von `Container.astro` und `Section.astro` importiert.

## Betroffene Dateien

- `src/types/component-variants.ts`
- `src/components/ui/Container.astro`
- `src/components/ui/Section.astro`
- `docs/04-component-guidelines.md`
- `docs/implementation/004-section-component.md`

## Entscheidungen

Die Komponente gehoert zu `src/components/ui/`, weil sie ein generischer Grundbaustein ist. Sie bekommt keine polymorphe `as`-Prop, keine individuellen Farb-Props und keine Props fuer Margin, Grid, Flex oder Textausrichtung.

`containerClass` wird ausschliesslich an den internen `Container` weitergegeben. Bei `contained = false` wird es ignoriert.

## Oeffentliche Schnittstelle

```ts
type SectionSpacing = "sm" | "md" | "lg";
type SectionBackground = "default" | "muted" | "primary";

interface Props {
  id?: string;
  spacing?: SectionSpacing;
  background?: SectionBackground;
  contained?: boolean;
  containerSize?: ContainerSize;
  class?: string;
  containerClass?: string;
}
```

Standardwerte:

- `spacing = "lg"`
- `background = "default"`
- `contained = true`
- `containerSize = "xl"`

Beispiel:

```astro
<Section>
  <h2>Unsere Leistungen</h2>
</Section>
```

Weiteres Beispiel:

```astro
<Section
  id="services"
  spacing="md"
  background="muted"
  containerSize="lg"
>
  <h2>Unsere Leistungen</h2>
</Section>
```

Vollbreiter Inhalt:

```astro
<Section contained={false}>
  <div>Vollbreiter Inhalt</div>
</Section>
```

## Varianten

Unterstuetzte Abstandsvarianten:

- `sm`
- `md`
- `lg`

Unterstuetzte Hintergrundvarianten:

- `default`
- `muted`
- `primary`

Neue Varianten duerfen nicht spontan in einzelnen Seiten erfunden werden.

## Container-Verhalten

Bei `contained = true` rendert die Komponente den Slot innerhalb von `Container`. `containerSize` und `containerClass` werden an den internen Container uebergeben.

Bei `contained = false` rendert die Komponente den Slot direkt innerhalb der Section. Es entsteht kein zusaetzlicher Wrapper.

## Styling und verwendete Tokens

Verwendet werden:

- `--space-8`
- `--space-12`
- `--space-16`
- `--space-24`
- `--color-background`
- `--color-surface-muted`
- `--color-text`
- `--color-primary`
- `--color-primary-contrast`

Vertikale Abstaende werden ueber `padding-block` und `clamp()` umgesetzt. Hintergrundvarianten verwenden ausschliesslich semantische Farb-Tokens.

## Semantik und Barrierefreiheit

Die Komponente rendert ein echtes `<section>`. Eine Section sollte grundsaetzlich eine zugaengliche Ueberschrift enthalten; diese Verantwortung liegt bei der aufrufenden Komponente. Die Komponente setzt keine unnoetigen ARIA-Attribute, veraendert keine Fokusreihenfolge und beeinflusst kein Tastaturverhalten.

Die optionale `id` kann fuer Sprunglinks verwendet werden. Hintergrundvarianten muessen ausreichende Farbkontraste gewaehrleisten; fuer `primary` wird `--color-primary-contrast` als Textfarbe gesetzt.

## Agentenfaehigkeit

Abstaende und Hintergruende sind auf feste Varianten begrenzt. Ein spaeterer Agent kann `spacing`, `background`, `contained` und `containerSize` deterministisch aendern. Stabile IDs koennen Abschnitte adressierbar machen. IDs werden nicht automatisch erzeugt oder veraendert.

Aenderungen an Variantennamen gelten als potenziell brechend und muessen dokumentiert werden.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.

## Offene Punkte

- Es gibt noch keine typisierte `Heading`-Komponente.
- Es gibt noch keine weiteren UI-Basiskomponenten wie `Button`.
- Die Startseite nutzt die neue Section-Komponente noch nicht, weil keine Demo-Umbauten vorgenommen wurden.

## Naechster Schritt

Als naechster Schritt sollte eine typisierte `Heading`-Komponente implementiert werden.
