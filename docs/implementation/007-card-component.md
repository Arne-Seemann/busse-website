# 007: Card-Komponente

## Ziel

Dieser Schritt implementiert eine kleine, generische `Card`-Komponente. Die Card stellt ausschliesslich eine wiederverwendbare strukturelle und visuelle Oberflaeche fuer spaetere inhaltsspezifische Komponenten bereit.

## Ausgangslage

Die grundlegenden UI-Komponenten `Container`, `Section`, `Heading`, `Button` und `ButtonLink` waren vorhanden. Das Designsystem bot semantische Tokens fuer Farben, Abstaende, Radien, Schatten und Uebergaenge. Eine generische Card-Komponente gab es noch nicht.

## Umsetzung

`src/components/ui/Card.astro` wurde angelegt. Die Komponente rendert ein neutrales `div`, bildet Varianten und Padding ueber strikt typisierte lokale Props auf Klassen ab und rendert ausschliesslich ihren Slot.

Die Styles bleiben lokal in `Card.astro`, weil aktuell nur diese eine Komponente sie verwendet.

## Betroffene Dateien

- `src/components/ui/Card.astro`
- `docs/04-component-guidelines.md`
- `docs/implementation/007-card-component.md`

## Entscheidungen

`CardVariant` und `CardPadding` bleiben komponentenlokal in `Card.astro`, weil es keinen zweiten Verbraucher gibt. `src/types/component-variants.ts` wurde nicht erweitert.

Die Card bekommt keine polymorphe `as`-Prop, keine `href`-Prop, keine Click-Handler, kein `tabindex`, keine ARIA-Rollen und keine Props fuer Titel, Beschreibung, Bild, Icon oder CTA.

## Oeffentliche Schnittstelle

```ts
type CardVariant = "default" | "muted" | "outlined";
type CardPadding = "sm" | "md" | "lg";

interface Props {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  class?: string;
}
```

Standardwerte:

- `variant = "default"`
- `padding = "md"`
- `interactive = false`

Beispiel:

```astro
<Card>
  <h3>Baumkontrolle</h3>
  <p>Regelmaessige Kontrolle fuer gesunde und sichere Baeume.</p>
</Card>
```

Muted-Beispiel:

```astro
<Card variant="muted" padding="lg">
  <h3>Persoenliche Beratung</h3>
  <p>Wir besprechen die notwendigen Massnahmen direkt vor Ort.</p>
</Card>
```

Interaktiver Kontext:

```astro
<Card variant="outlined" interactive>
  <h3>
    <a href="/leistungen/baumpflege">Professionelle Baumpflege</a>
  </h3>
  <p>Mehr ueber diese Leistung erfahren.</p>
</Card>
```

## Varianten

Unterstuetzte Oberflaechenvarianten:

- `default`: normale Kartenoberflaeche mit `--color-surface`, Rahmen und dezentem Schatten.
- `muted`: zurueckhaltend abgesetzte Oberflaeche mit `--color-surface-muted`.
- `outlined`: rahmenbetonte Card mit `--color-background` und ohne Schatten.

Neue Varianten duerfen nicht spontan in einzelnen Seiten erfunden werden.

## Padding-Varianten

Unterstuetzte Innenabstaende:

- `sm`: `--space-4`
- `md`: `--space-6`
- `lg`: `--space-8`

Die Card setzt ausschliesslich Innenabstaende und bietet keine Margin-Props.

## Interactive-Verhalten

`interactive` macht die Card nicht selbst klickbar. Es wird kein Link erzeugt, kein `tabindex` gesetzt, keine Rolle vergeben und kein Click-Handler ergaenzt.

Die Prop aktiviert nur eine zurueckhaltende visuelle Rueckmeldung ueber Hover und `:focus-within`. `:focus-within` ist eine Ergaenzung zum Fokusindikator des enthaltenen interaktiven Elements und ersetzt ihn nicht. Bei reduzierter Bewegung wird die Transformation deaktiviert.

Eine visuell interaktive Card soll nicht ohne tatsaechlich erreichbares interaktives Element im Inhalt verwendet werden.

## Verwendete Tokens

Verwendet werden:

- `--color-surface`
- `--color-surface-muted`
- `--color-background`
- `--color-border`
- `--color-primary`
- `--color-text`
- `--space-4`
- `--space-6`
- `--space-8`
- `--radius-lg`
- `--shadow-sm`
- `--shadow-md`
- `--duration-fast`
- `--easing-standard`

## Semantik und Barrierefreiheit

Die Card selbst besitzt keine interaktive Semantik. Interaktive Inhalte muessen native Links oder Buttons verwenden. Die Card wird nicht automatisch fokussierbar. Fokusindikatoren enthaltener Elemente bleiben sichtbar. Inhalte innerhalb der Card muessen eine sinnvolle semantische Struktur besitzen.

## Agentenfaehigkeit

Varianten und Innenabstaende sind begrenzt und deterministisch. Ein spaeterer Agent kann Oberflaeche und Padding kontrolliert aendern. `interactive` darf nur gesetzt werden, wenn ein tatsaechlicher interaktiver Inhalt vorhanden ist.

Der Agent darf keine neuen Card-Varianten spontan auf einzelnen Seiten erfinden. Die Card enthaelt bewusst keine projektspezifische Inhalts-API. Inhaltsspezifische Karten sollen spaeter aus der generischen Card zusammengesetzt werden. Aenderungen an Variantennamen gelten als potenziell brechend.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.
- Die CSS-Ausgabe wurde technisch eingeschaetzt. Da die Card-Styles lokal in genau einer Astro-Komponente liegen und keine gemeinsame Card-CSS-Datei existiert, gibt es fuer diese Aufgabe kein erwartbares Duplizierungsrisiko durch mehrfach importierte Card-Styles.

## Offene Punkte

- Es gibt noch keine inhaltsspezifischen Cards wie `ServiceCard`, `ProjectCard` oder `TestimonialCard`.
- Es gibt noch keine Bildbereiche, Badges oder CTA-Strukturen fuer Cards.
- Die Starterseite nutzt die Card noch nicht, weil keine Demo-Umbauten vorgenommen wurden.

## Naechster Schritt

Als naechster Schritt sollte der aktuelle Projektstand genutzt werden, um die Astro-Starterseite durch eine minimale strukturelle Startseite aus den vorhandenen Grundkomponenten abzulösen. Das ist sinnvoller als eine weitere isolierte UI-Komponente, weil die vorhandenen Primitives dann erstmals im Zusammenspiel geprueft werden koennen.
