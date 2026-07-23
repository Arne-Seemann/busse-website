# 006: Button- und ButtonLink-Komponenten

## Ziel

Dieser Schritt implementiert zwei semantisch getrennte, visuell konsistente Komponenten: `Button` fuer Aktionen und `ButtonLink` fuer Navigation.

## Ausgangslage

`Container`, `Section` und `Heading` waren als grundlegende UI-Komponenten vorhanden. Gemeinsame Komponentenvarianten lagen bereits in `src/types/component-variants.ts`. Es gab noch keine Button- oder Link-Komponente und kein gemeinsames Button-Stylesheet.

## Architekturentscheidung zur Trennung von Button und ButtonLink

Aktion und Navigation bleiben getrennt. `Button.astro` rendert ein natives `<button>`. `ButtonLink.astro` rendert ein natives `<a>`. Es gibt keine freie polymorphe `as`-Prop, keinen Link mit `role="button"` und keinen Button mit `href`.

Diese Trennung verhindert, dass visuelle Aehnlichkeit die native HTML-Semantik verdeckt.

## Betroffene Dateien

- `src/components/ui/Button.astro`
- `src/components/ui/ButtonLink.astro`
- `src/styles/components/button.css`
- `src/types/component-variants.ts`
- `docs/04-component-guidelines.md`
- `docs/implementation/006-button-components.md`

## Oeffentliche Schnittstellen

`Button`:

```ts
interface Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
  class?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
}
```

Standardwerte: `variant = "primary"`, `size = "md"`, `type = "button"`, `disabled = false`, `fullWidth = false`.

`ButtonLink`:

```ts
interface Props {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  class?: string;
  target?: "_self" | "_blank" | "_parent" | "_top";
  rel?: string;
  ariaLabel?: string;
  download?: boolean | string;
}
```

Standardwerte: `variant = "primary"`, `size = "md"`, `fullWidth = false`.

## Gemeinsame Varianten

Die gemeinsamen Typen liegen in `src/types/component-variants.ts`, weil sie tatsaechlich von zwei Komponenten verwendet werden:

```ts
export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";
```

Unterstuetzte Varianten:

- `primary`
- `secondary`
- `ghost`

Unterstuetzte Groessen:

- `sm`
- `md`
- `lg`

## Gemeinsame Styles

Die gemeinsame visuelle Darstellung liegt in `src/styles/components/button.css`. Beide Komponenten importieren dieses Stylesheet. Die Klassen sind neutral und komponentenbezogen benannt, zum Beispiel `button`, `button--primary`, `button--md` und `button--full-width`.

Es wurde keine interne `ButtonBase.astro`-Komponente angelegt, weil gemeinsame Typen und gemeinsames CSS die relevante Duplizierung ausreichend reduzieren.

## Button-spezifisches Verhalten

`Button` setzt standardmaessig `type="button"`, damit ein Button innerhalb eines Formulars nicht unbeabsichtigt absendet. `disabled` wird als natives HTML-Attribut umgesetzt. `name`, `value` und `ariaLabel` werden nur als einfache Attribute weitergereicht.

Beispiele:

```astro
<Button type="submit">
  Formular absenden
</Button>
```

```astro
<Button variant="secondary" size="sm">
  Vorschau oeffnen
</Button>
```

```astro
<Button disabled>
  Wird gespeichert
</Button>
```

## ButtonLink-spezifisches Verhalten

`ButtonLink` rendert ein natives `<a>` und erfordert `href`. Die Komponente trifft keine automatische Entscheidung, ob ein Link intern oder extern ist. `download` wird als natives Link-Attribut unterstuetzt.

Beispiele:

```astro
<ButtonLink href="/kontakt">
  Kontakt aufnehmen
</ButtonLink>
```

```astro
<ButtonLink
  href="https://example.com"
  target="_blank"
  variant="ghost"
>
  Externe Website
</ButtonLink>
```

```astro
<ButtonLink href="/leistungen" fullWidth>
  Alle Leistungen
</ButtonLink>
```

## Sichere Behandlung von `target="_blank"`

Wenn `target="_blank"` gesetzt ist, stellt `ButtonLink` sicher, dass `rel` die Werte `noopener` und `noreferrer` enthaelt. Ein explizit uebergebener `rel`-Wert wird erhalten und nur um fehlende Sicherheitswerte ergaenzt.

## Disabled-Verhalten

Nur `Button` unterstuetzt `disabled`. Ein deaktivierter Button nutzt das native `disabled`-Attribut, ist visuell abgeschwaecht, zeigt keinen aktiven Hover-Eindruck und verwendet einen passenden Cursor.

`ButtonLink` unterstuetzt bewusst keine Disabled-Prop, weil deaktivierte Links semantisch problematisch sind und nicht kuenstlich nachgebaut werden.

## Verwendete Tokens

Verwendet werden:

- `--color-primary`
- `--color-primary-hover`
- `--color-primary-contrast`
- `--color-secondary`
- `--color-secondary-hover`
- `--color-secondary-contrast`
- `--color-surface-muted`
- `--color-text`
- `--color-border`
- `--color-focus`
- `--font-family-body`
- `--font-size-sm`
- `--font-size-base`
- `--font-size-lg`
- `--font-weight-semibold`
- `--line-height-normal`
- `--space-2`
- `--space-3`
- `--space-4`
- `--space-5`
- `--space-6`
- `--radius-md`
- `--duration-fast`
- `--easing-standard`

## Barrierefreiheit

Buttons sind fuer Aktionen. Links sind fuer Navigation. Der sichtbare Text sollte den Zweck verstaendlich beschreiben. `ariaLabel` ist nur fuer Faelle gedacht, in denen der sichtbare Text nicht ausreicht. Der Fokusindikator darf nicht entfernt werden. Farbunterschiede allein sollen Zustaende nicht unverstaendlich machen. Disabled Links werden bewusst nicht unterstuetzt.

## Agentenfaehigkeit

Aktion und Navigation sind als unterschiedliche Komponenten eindeutig adressierbar. Varianten und Groessen sind begrenzt und deterministisch. Ein spaeterer Agent kann Text, Ziel, Variante und Groesse kontrolliert aendern.

Ein Agent darf einen `Button` nicht allein aufgrund der Optik in einen `ButtonLink` umwandeln oder umgekehrt; die semantische Absicht muss geprueft werden. Neue Varianten duerfen nicht spontan auf einzelnen Seiten erfunden werden. Variantennamen gelten als oeffentliche API. Freie CSS-Werte gehoeren nicht zur oeffentlichen Komponenten-API.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.

## Offene Punkte

- Es gibt noch keine Icon-Unterstuetzung.
- Es gibt noch keine Ladezustaende oder Toggle-Buttons.
- Es gibt noch keine Formularkomponenten.
- Die Starterseite nutzt die neuen Komponenten noch nicht, weil keine Demo-Umbauten vorgenommen wurden.

## Naechster Schritt

Als naechster Schritt sollte eine grundlegende `Card`-Komponente implementiert werden. Die Card sollte zunaechst nur Struktur und visuelle Oberflaeche bereitstellen und noch keine projektspezifischen Inhaltsvarianten besitzen.

