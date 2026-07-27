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

Aktuelle Sections:

```text
src/components/sections/Hero.astro
src/components/sections/FeatureGrid.astro
src/components/sections/ImageText.astro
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

## FeatureGrid

`FeatureGrid` ist eine produktionsnahe Section fuer gleichwertige Feature-, Leistungs-, Kompetenz-, Vorteil- oder Einsatzbereichslisten.

### Zweck

Die Section rendert einen wiederverwendbaren Abschnitt mit optionalem Eyebrow, sichtbarer `h2`, optionaler Einleitung, einer semantischen Liste aus Karten und optionaler gemeinsamer Abschlussaktion. Sie ist fuer Inhalte gedacht, die als gleichwertige Gruppe scannbar sein sollen.

Geeignete Anwendungsfaelle:

- Hauptleistungen auf einer Startseite oder Leistungsseite
- Vorteile oder Leistungsversprechen
- Kompetenzen und Qualifikationen, sofern gleichwertig dargestellt
- Einsatzbereiche oder Zielgruppen, sofern bestaetigte Inhalte vorliegen

Ungeeignete Anwendungsfaelle:

- stark unterschiedliche redaktionelle Artikel
- Projektgalerien mit Bildern
- Prozessschritte mit fester Reihenfolge
- FAQs
- interaktive Filter, Tabs, Slider oder Page-Builder-Strukturen

### Props

```ts
type SectionTone = "default" | "muted" | "accent" | "dark";
type SectionSpacing = "compact" | "default" | "large";
type FeatureColumns = 2 | 3 | 4;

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
  columns?: FeatureColumns;
  tone?: SectionTone;
  spacing?: SectionSpacing;
  action?: SectionAction;
}
```

Standardwerte:

- `columns = 3`
- `tone = "default"`
- `spacing = "default"`

### Semantik

`FeatureGrid` verwendet die gemeinsame `Section`-Komponente und kann eine stabile `id` erhalten. Der Section-Kopf erzeugt eine sichtbare `h2`. Die Items werden als zusammengehoerige `<ul>` gerendert. Jedes Item steht in einem `<li>` und enthaelt eine Card mit einem `<article>`, einer `h3`, optionaler Beschreibung und optionalem Textlink.

Die Section erzeugt kein `h1`. Pro Seite bleibt der Hero oder Seiteneinstieg fuer das `h1` verantwortlich.

### Linkmodell

Eine Karte ist kein vollflaechiger Link. Wenn ein Item ein `href` besitzt, wird am Kartenende ein nativer Textlink gerendert. Wenn kein `linkLabel` angegeben ist, nutzt die Section den robusten Standard `Mehr zu {title}`. Ein `linkLabel` ohne `href` wird nicht gerendert.

Die gemeinsame optionale `action` gehoert unter das gesamte Grid und wird mit `ButtonLink` gerendert. Individuelle primaere Buttons in jeder Karte sind nicht Teil dieser Section.

### Spaltenverhalten

`columns` beschreibt die maximale Spaltenzahl auf grossen Viewports. Mobil rendert die Section einspaltig. Ab mittleren Viewports werden zwei Spalten verwendet, sofern Platz vorhanden ist. Ab grossen Viewports werden bei `columns={3}` drei Spalten und bei `columns={4}` zunaechst drei, dann vier Spalten verwendet. `columns={2}` bleibt maximal zweispaltig.

Die Karten strecken sich innerhalb einer Grid-Reihe. Der interne Karteninhalt verwendet Flexbox, sodass optionale Links konsistent am unteren Kartenende sitzen koennen. Es gibt keine feste Kartenhoehe.

### Tone und Spacing

Die Section verwendet ausschliesslich die gemeinsame neue Section-Sprache:

- `tone`: `default`, `muted`, `accent`, `dark`
- `spacing`: `compact`, `default`, `large`

FeatureGrid nutzt vorhandene semantische Tokens fuer Hintergruende, Text, Rahmen, Links, Fokus und Abstaende. Es fuehrt keine eigenen globalen Tokens ein.

### Inhaltsanforderungen

`title` muss nicht leer sein. `items` muss mindestens ein Item enthalten. Jedes Item benoetigt einen nicht leeren Titel. Ein vorhandenes, aber leeres `href` fuehrt zu einem Entwicklungsfehler. Eine gemeinsame `action` muss nicht leeres `label` und `href` besitzen.

Diese invaliden redaktionellen Daten fuehren bewusst zu Build- beziehungsweise Entwicklungsfehlern, damit keine leeren Karten, leeren Links oder unfertigen Sections veroeffentlicht werden.

### Beispiel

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

### Grenzen

Die Section erzeugt keine Inhalte automatisch, enthaelt keine Icons, Bilder, Animationen, Filter, Tabs, Slider, Client-JavaScript, Section-Registry oder Page-Builder-Logik.

## ImageText

`ImageText` ist eine produktionsnahe Section fuer Unternehmens-, Vertrauens- und Inhaltsabschnitte mit genau einem Bild und genau einem Textbereich.

### Zweck

Die Section kombiniert optionalen Eyebrow, sichtbare `h2`, einen verpflichtenden Fliesstext, ein verpflichtendes Bild und optional eine gemeinsame Aktion. Sie eignet sich fuer Ueber-uns-Abschnitte, Warum-wir-Inhalte, Firmenvorstellungen, Philosophie, Regionalitaet, Nachhaltigkeit oder allgemeine Vertrauensabschnitte.

Nicht geeignet ist sie fuer Galerien, Testimonials, Prozesse, Statistiken, FAQ, Timelines, Card-Grids, Rich Text oder mehrere Bilder.

### Props

```ts
type ImagePosition = "left" | "right";
type SectionTone = "default" | "muted" | "accent" | "dark";
type SectionSpacing = "compact" | "default" | "large";

interface Props {
  id?: string;
  eyebrow?: string;
  title: string;
  text: string;
  image: {
    src: string;
    alt: string;
  };
  imagePosition?: ImagePosition;
  tone?: SectionTone;
  spacing?: SectionSpacing;
  action?: {
    label: string;
    href: string;
    variant?: "primary" | "secondary" | "ghost";
  };
}
```

Standardwerte:

- `imagePosition = "right"`
- `tone = "default"`
- `spacing = "default"`

### Bildregeln

Das Bild ist Pflicht und wird als normales `<img>` gerendert. `src` und `alt` muessen nicht leer sein. Fehlende oder leere Werte fuehren zu einem Entwicklungsfehler. Mehrere Bilder, Galerien, Lightboxen, Slider, Videos, Overlays, Badges oder Floating Cards sind nicht Teil dieser Section.

### Layout und Responsive Verhalten

Es gibt genau zwei Layoutvarianten: Bild links oder Bild rechts. Mobil rendert die Section einspaltig und zeigt das Bild oberhalb des Textbereichs. Ab groesseren Viewports entsteht ein zweispaltiges Grid; `imagePosition` steuert dann die Bildseite. Das Bild nutzt die verfuegbare Breite, bleibt unverzerrt und verwendet vorhandene Radius-, Rahmen- und Schatten-Tokens.

### Tone und Spacing

`ImageText` nutzt ausschliesslich die gemeinsame Section-Sprache:

- `tone`: `default`, `muted`, `accent`, `dark`
- `spacing`: `compact`, `default`, `large`

Beschreibung und Eyebrow verwenden lokale Kontrastvariablen auf Basis vorhandener semantischer Tokens. Es werden keine neuen globalen Tokens eingefuehrt.

### Accessibility

Die Section erzeugt eine sichtbare `h2`, nutzt ein echtes Bild mit sinnvollem Alternativtext und rendert die optionale Aktion als nativen Link ueber `ButtonLink`. Fokuszustaende stammen aus der globalen Baseline. Der DOM bleibt Text vor Bild; mobil wird das Bild visuell oberhalb angeordnet.

### Beispiel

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

### Grenzen

Die Section erzeugt keine Inhalte automatisch, unterstuetzt kein Markdown, keine Listen, keine Rich-Text-Engine, keine Icons, keine Animationen, kein Client-JavaScript und keine kundenspezifische Sonderlogik.
