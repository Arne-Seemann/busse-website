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
src/components/sections/CtaPanel.astro
```

## Gemeinsame Section-Varianten

Sections verwenden gemeinsame Begriffe:

```ts
type SectionTone = "default" | "muted" | "accent" | "dark";
type SectionSpacing = "compact" | "default" | "large";
```

Neue Sections sollen diese Sprache verwenden. Neue Varianten sind nur sinnvoll, wenn ein wiederkehrender Bedarf entsteht.


## Core-UI-APIs

Die gemeinsamen Variantentypen liegen in `src/types/component-variants.ts`. Sie trennen Darstellungsvarianten von redaktionellen Inhalten und verhindern parallele lokale Variantensprachen.

### Container

`Container` besitzt bewusst nur `size` und `class`. Die Komponente setzt Breite und horizontales Padding, aber keine Farben, keine Spacing-Logik und keine Section-Semantik.

### Section

`Section` kapselt vertikalen Rhythmus, Tone und optionalen Container. `tone` ersetzt die aeltere `background`-Sprache; `background` und die alten Spacing-Werte `sm`, `md`, `lg` bleiben fuer bestehende Verwendungen kompatibel. Mit `as` kann die semantische Root bei Bedarf auf `div`, `article` oder `aside` gesetzt werden.

### Heading

`Heading` trennt Semantik und Darstellung ueber `level` und `size`. Eyebrows sind optional und werden nicht als Ueberschrift gerendert.

### Button und ButtonLink

`Button` ist fuer echte Button-Aktionen, `ButtonLink` fuer Navigation. Beide verwenden dieselben Varianten und Groessen, aber getrennte native Elemente. Dark-Surface-Anpassungen erfolgen ueber Kontextklassen, nicht ueber Inlinefarben.

### Card

`Card` ist standardmaessig eine Informationskarte. Wird `href` gesetzt, rendert sie eine Single-Destination-Card als vollflaechigen nativen Link mit sichtbarem Fokus, Hover, Pointer und Pfeil. In diesem Modus duerfen keine weiteren interaktiven Elemente in den Slot gelegt werden. Karten mit mehreren Aktionen bleiben ohne `href` und enthalten ihre Aktionen explizit im Inhalt.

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
  primaryAction={{ label: "Projekt anfragen", href: "/kontakt" }}
  secondaryAction={{ label: "Leistungen ansehen", href: "/leistungen", variant: "ghost" }}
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

`FeatureGrid` verwendet die gemeinsame `Section`-Komponente und kann eine stabile `id` erhalten. Der Section-Kopf erzeugt eine sichtbare `h2`. Die Items werden als zusammengehoerige `<ul>` gerendert. Jedes Item steht in einem `<li>` und enthaelt eine `Card` mit einem `<article>`, einer `h3` und optionaler Beschreibung. Wenn ein Item ein `href` besitzt, uebernimmt `Card` den Full-Card-Link.

Die Section erzeugt kein `h1`. Pro Seite bleibt der Hero oder Seiteneinstieg fuer das `h1` verantwortlich.

### Linkmodell

Eine Karte mit `href` ist eine Single-Destination-Card: Die gesamte Karte ist ein nativer Link. `Card` rendert den sichtbaren Linkhinweis mit Pfeil und den Focus-Zustand. Wenn kein `linkLabel` angegeben ist, nutzt die Section den robusten Standard `Mehr zu {title}`. Ein `linkLabel` ohne `href` wird nicht gerendert.

Die gemeinsame optionale `action` gehoert unter das gesamte Grid und wird mit `ButtonLink` gerendert. Individuelle primaere Buttons in jeder Karte sind nicht Teil dieser Section.

### Spaltenverhalten

`columns` beschreibt die maximale Spaltenzahl auf grossen Viewports. Mobil rendert die Section einspaltig. Ab mittleren Viewports werden zwei Spalten verwendet, sofern Platz vorhanden ist. Ab grossen Viewports werden bei `columns={3}` drei Spalten und bei `columns={4}` zunaechst drei, dann vier Spalten verwendet. `columns={2}` bleibt maximal zweispaltig.

Die Karten strecken sich innerhalb einer Grid-Reihe. Das Full-Card-Link-Layout sitzt in `Card`; `FeatureGrid` dupliziert diese Logik nicht. Es gibt keine feste Kartenhoehe.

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

## CtaPanel

`CtaPanel` ist eine containergebundene Standard-Section fuer eine einzelne Abschluss- oder Zwischen-CTA ohne Business-Annahmen.

### Zweck

Die Section rendert optional Eyebrow, sichtbare `h2`, optionale Beschreibung und bis zu zwei Aktionen. Sie eignet sich fuer generische Kontakt-, Anfrage-, Download- oder Weiterfuehrungs-CTAs, erzeugt aber keine Inhalte automatisch.

### Props

```ts
type CtaPanelTone = "default" | "muted" | "dark";
type SectionSpacing = "compact" | "default" | "large";

type CtaPanelAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
};

interface Props {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  primaryAction?: CtaPanelAction;
  secondaryAction?: CtaPanelAction;
  tone?: CtaPanelTone;
  spacing?: SectionSpacing;
  containerSize?: "sm" | "md" | "lg" | "xl";
  class?: string;
}
```

Standardwerte:

- `tone = "dark"`
- `spacing = "default"`
- `containerSize = "lg"`

### Verhalten

`CtaPanel` nutzt intern `Section`, `Heading` und `ButtonLink`. Auf dunkler Surface wird die primaere Aktion standardmaessig als `secondary` gerendert, damit die Button-Darstellung ueber die Dark-Surface-Regeln lesbar bleibt. Die Komponente setzt keine Inlinefarben und enthaelt keine kundenspezifische Kontaktlogik.

## Projektspezifische Service-Darstellung

`src/components/services/ServiceContent.astro` ist eine schlanke projektspezifische Darstellungs-Komponente fuer die Service-Detailseiten von Baumpflege Busse. Sie rendert typisierte Service-Daten aus `src/content/services.ts` und setzt dabei vorhandene UI- und Layout-Komponenten zusammen.

Die Komponente ist keine generische Section, keine Section Registry und kein Page Builder. Sie unterstuetzt nur die einfachen Service-Inhaltsbloecke, die fuer die aktuellen elf Leistungsseiten benoetigt werden: Text, Listen, Bild-Text und Hinweise.

Grenzen:

- keine kundenspezifischen Inhalte hart codieren
- keine beliebige Komponentenregistrierung
- kein Client-JavaScript
- keine externen Medien
- Erweiterung nur, wenn ein konkreter Service-Inhalt sie benoetigt
## Projektspezifische Qualifikationsliste

`src/components/about/QualificationsList.astro` ist eine schlanke projektspezifische Darstellungs-Komponente fuer die Ueber-uns-Seite von Baumpflege Busse. Sie erhaelt Qualifikationsdaten als Props, gruppiert sie nach den Kategorien aus `src/content/qualifications.ts` und rendert semantische Listen mit vorhandenen UI-Bausteinen.

Die Komponente enthaelt keine eigenen Qualifikationsdaten, keine Filterlogik, keine externe Medienlogik und kein Client-JavaScript. Sie ist keine generische Datenvisualisierung und keine Section Registry.

## Projektspezifische Maschinenuebersicht

`src/components/machinery/MachineryGrid.astro` ist eine schlanke projektspezifische Darstellungs-Komponente fuer die Maschinenpark-Seite von Baumpflege Busse. Sie erhaelt gruppierte Maschinendaten als Props, rendert Maschinenkarten, technische Stichpunkte und passende Leistungslinks mit vorhandenen UI-Bausteinen.

Die Komponente enthaelt keine Maschinendaten, keine Filter- oder Sortierlogik, keine externe Medienlogik und kein Client-JavaScript. Sie ist keine allgemeine Inventarverwaltung und keine Section Registry.

## Projektspezifische Formularoberflaeche

`src/components/forms/ContactForm.astro` rendert die vorbereitete Kontaktformular-Oberflaeche fuer `/kontakt`. Die Komponente erhaelt Leistungsdaten als Props, nutzt semantische Formularfelder, sichtbare Labels, Hilfetexte und einen deaktivierten Absendezustand. Sie versendet keine Daten, enthaelt keine Kontaktdaten und ist keine allgemeine Formular-Engine.
## ButtonLink-Aktualisierung fuer aktive CTAs

`ButtonLink` unterstuetzt neben `ariaLabel` optional `ariaCurrent="page"`. Dies wird aktuell nur fuer den hervorgehobenen Header-CTA auf `/kontakt` genutzt, weil Kontakt nicht mehr zugleich normaler Navigationslink ist. Normale Navigationslinks behalten ihre eigene `aria-current`-Logik im Header.
