# 021 - ImageText-Section

## Ziel

Diese Iteration uebernimmt `ImageText` als generische, produktionsnahe Blueprint-Section fuer Inhaltsabschnitte mit genau einem Bild und genau einem Textbereich.

## Ausgangslage

Das Blueprint enthaelt `Hero`, `FeatureGrid`, die gemeinsame Section-Variantensprache und UI-Primitives wie `Heading` und `ButtonLink`. Zweispaltige Bild-Text-Abschnitte sollen nicht lokal pro Seite dupliziert werden, wenn sie durch eine stabile Section-API abbildbar sind.

## Betroffene Dateien

Angelegt:

- `src/components/sections/ImageText.astro`
- `public/images/placeholders/image-text-placeholder.svg`
- `docs/implementation/021-image-text-section.md`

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
interface Props {
  id?: string;
  eyebrow?: string;
  title: string;
  text: string;
  image: {
    src: string;
    alt: string;
  };
  imagePosition?: "left" | "right";
  tone?: "default" | "muted" | "accent" | "dark";
  spacing?: "compact" | "default" | "large";
  action?: {
    label: string;
    href: string;
    variant?: "primary" | "secondary" | "ghost";
  };
}
```

Defaults: `imagePosition = "right"`, `tone = "default"`, `spacing = "default"`.

## Semantik und Verhalten

`ImageText` rendert eine `Section` mit optionaler stabiler `id`, optionalem Eyebrow, sichtbarer `h2`, verpflichtendem Fliesstext, verpflichtendem Bild und optional genau einer Action ueber `ButtonLink`.

Das Bild wird als normales `img` gerendert. `src` und `alt` muessen nicht leer sein. Es gibt keine feste Bildhoehe und keine Bildverzerrung.

## Responsive Verhalten

Mobil wird das Bild visuell oberhalb des Textes gezeigt. Ab groesseren Viewports rendert die Section zweispaltig. `imagePosition` steuert dann, ob das Bild links oder rechts steht.

## Validierung

Die Section wirft Entwicklungs- beziehungsweise Build-Fehler bei leerem `title`, leerem `text`, leerem `image.src`, leerem `image.alt` sowie leerem `action.label` oder `action.href`.

## Accessibility

Die Section nutzt eine sichtbare `h2`, normalen Fliesstext, ein echtes Bild mit Pflicht-Alt-Text und native Links ueber `ButtonLink`. Fokuszustaende stammen aus der globalen Baseline. Es entsteht kein Client-JavaScript.

## Grenzen

Nicht enthalten sind mehrere Bilder, Galerien, Lightboxen, Slider, Videos, Floating Cards, Markdown, Rich Text, Listen, Icons, Animationen, CMS-Logik oder kundenspezifische Sonderlogik.

## Beispiel

```astro
<ImageText
  eyebrow="Einordnung"
  title="Ein Abschnitt fuer Vertrauen und Kontext"
  text="Kurzer Fliesstext fuer eine spaeter freigegebene Unternehmensvorstellung."
  image={{
    src: "/images/placeholders/image-text-placeholder.svg",
    alt: "Neutraler Platzhalter fuer einen Bild-Text-Abschnitt",
  }}
  imagePosition="right"
  tone="default"
  spacing="default"
/>
```