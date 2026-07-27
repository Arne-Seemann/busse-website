# 020 - FeatureGrid-Section

## Ziel

Diese Iteration uebernimmt `FeatureGrid` als generische, produktionsnahe Blueprint-Section fuer gleichwertige Feature-, Leistungs-, Vorteils-, Kompetenz- oder Einsatzbereichsuebersichten.

## Ausgangslage

Das Blueprint besass bereits `Hero`, `Section`, `Heading`, `Card`, `ButtonLink`, zentrale Design-Tokens und eine generische Startseite. Wiederkehrende Card-Grids sollen nicht lokal pro Seite neu aufgebaut werden, wenn sie durch eine stabile Section-API abbildbar sind.

## Betroffene Dateien

Angelegt:

- `src/components/sections/FeatureGrid.astro`
- `docs/implementation/020-feature-grid-section.md`

Geaendert:

- `src/pages/index.astro`
- `docs/04-components.md`
- `docs/07-agent-readiness.md`
- `README.md`

Nicht geaendert:

- UI-Primitives
- globale Konfiguration
- Rechtsseiten
- Dependencies

## API und Defaults

```ts
interface FeatureItem {
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}

interface SectionAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

interface Props {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
  tone?: "default" | "muted" | "accent" | "dark";
  spacing?: "compact" | "default" | "large";
  action?: SectionAction;
}
```

Defaults: `columns = 3`, `tone = "default"`, `spacing = "default"`.

## Semantik und Verhalten

`FeatureGrid` rendert eine `Section` mit optionaler stabiler `id`, sichtbarer `h2`, optionaler Beschreibung und einer zusammenhaengenden Liste. Die Items stehen in `ul > li`; jede Karte enthaelt ein `article` mit `h3`, optionaler Beschreibung und optionalem Textlink.

Karten sind nicht vollflaechig klickbar. Wenn ein Item ein `href` besitzt, wird am Kartenende ein nativer Textlink gerendert. Ohne `linkLabel` nutzt die Section `Mehr zu {title}`. Ein `linkLabel` ohne `href` wird nicht gerendert.

Eine optionale gemeinsame `action` wird unterhalb des gesamten Grids mit `ButtonLink` gerendert.

## Responsive Verhalten

Mobil rendert die Section einspaltig. Ab mittleren Viewports werden zwei Spalten verwendet. Auf grossen Viewports begrenzt `columns` die maximale Spaltenzahl auf zwei, drei oder vier Spalten. Die Karten strecken sich innerhalb einer Grid-Reihe, setzen aber keine feste Hoehe.

## Validierung

Die Section wirft Entwicklungs- beziehungsweise Build-Fehler bei leerem Section-Titel, fehlenden Items, leerem Item-Titel, vorhandenem aber leerem Item-`href` sowie leerem `action.label` oder `action.href`.

## Accessibility

Die Section nutzt semantische Listen, sichtbare Ueberschriften, echte Artikel und native Links. Linktexte sind entweder explizit gesetzt oder aus dem Item-Titel ableitbar. Es entsteht kein Client-JavaScript.

## Grenzen

Nicht enthalten sind Icons, Bilder, Filter, Tabs, Slider, Prozesslogik, FAQ-Verhalten, Galerieverhalten, Section Registry, Page Builder oder kundenspezifische Sonderlogik.

## Beispiel

```astro
<FeatureGrid
  id="leistungen"
  eyebrow="Leistungen"
  title="Klar strukturierte Unterstuetzung fuer lokale Projekte"
  description="Drei typische Bereiche zeigen, wie aus einem ersten Anliegen ein planbarer Auftrag werden kann."
  items={featureItems}
  columns={3}
  tone="muted"
  spacing="default"
/>
```