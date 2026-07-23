# Komponenten

Dieses Dokument beschreibt die aktuelle Komponentenarchitektur des Website-Blueprints.

## Ebenen

### Primitives

Primitives sind kleine, wiederverwendbare Bausteine ohne vollstaendige Seitenfunktion. Sie stellen begrenzte APIs und stabile Varianten bereit.

Beispiele:

- `Heading`
- `Button`
- `ButtonLink`
- `Card`

### Layout-Komponenten

Layout-Komponenten organisieren Struktur, Seitenrahmen oder grundlegende Abstaende.

Beispiele:

- `Layout`
- `Header`
- `Footer`
- `Container`
- `Section`

### Sections

Sections sind vollstaendige Seitenabschnitte mit klarer inhaltlicher Aufgabe. Sie duerfen Primitives und Layout-Komponenten zusammensetzen und kapseln ihr responsives Layout.

Ablageort:

```text
src/components/sections/
```

Aktuelle Section:

```text
src/components/sections/Hero.astro
```

## Gemeinsame Section-Varianten

Sections verwenden gemeinsame Begriffe:

```ts
type SectionTone = "default" | "muted" | "accent" | "dark";
type SectionSpacing = "compact" | "default" | "large";
```

Neue Sections sollen diese Sprache verwenden. Neue Varianten sind nur sinnvoll, wenn ein wiederkehrender Bedarf entsteht.

## Hero

`Hero` ist die erste produktionsnahe Section fuer Seiteneinstiege.

### Zweck

Der Hero stellt einen starken Einstieg fuer Unternehmenswebsites bereit. Er rendert standardmaessig ein sichtbares `h1`, optional Eyebrow, Beschreibung, bis zu zwei Aktionen und optional ein inhaltliches Bild.

### Props

```ts
type HeroLayout = "centered" | "split" | "split-reversed";
type SectionTone = "default" | "muted" | "accent" | "dark";
type SectionSpacing = "compact" | "default" | "large";

interface HeroAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

interface HeroImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  image?: HeroImage;
  layout?: HeroLayout;
  tone?: SectionTone;
  spacing?: SectionSpacing;
}
```

### Layouts

- `centered`: zentrierter Hero ohne notwendiges Bild
- `split`: Text links, Bild rechts ab ausreichender Breite
- `split-reversed`: Text rechts, Bild links ab ausreichender Breite

Wenn ein Bild vorhanden ist und kein Layout gesetzt wurde, verwendet der Hero `split`. Ohne Bild faellt ein Split-Layout auf `centered` zurueck.

### Bildverhalten

Bilder werden als echte `<img>`-Elemente gerendert. `alt` ist Pflicht, `width` und `height` sind optional. Bilder verwenden `loading="eager"`, `decoding="async"`, ein stabiles Seitenverhaeltnis und `object-fit: cover`.

### Ueberschriftenhierarchie

Der Hero rendert ein `h1` und ist fuer den oberen Seiteneinstieg gedacht. Pro Seite sollte normalerweise genau ein Hero mit `h1` eingesetzt werden. Nachfolgende Sections verwenden in der Regel `h2`.

### Beispiel

```astro
<Hero
  eyebrow="Astro Website Blueprint"
  title="Schneller zu klaren, professionellen Unternehmenswebsites."
  description="Ein modularer Ausgangspunkt mit wiederverwendbaren Komponenten und kontrollierten Qualitaetspruefungen."
  primaryAction={{ label: "Anfrage stellen", href: "#kontakt" }}
  secondaryAction={{ label: "Leistungen ansehen", href: "#leistungen", variant: "ghost" }}
  layout="centered"
  tone="default"
  spacing="large"
/>
```

## Grenzen

Die Hero-Section erzeugt keine Inhalte automatisch, enthaelt kein Client-JavaScript, keine Animationen, keine Bildbeschaffung und keine branchenspezifischen Varianten.
