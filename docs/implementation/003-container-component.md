# 003: Container-Komponente und Astro-Typecheck

## Ziel

Dieser Schritt richtet Astro-Typechecking als regulaeren Projekt-Check ein und implementiert eine kleine, wiederverwendbare `Container`-Komponente.

## Ausgangslage

Das Designsystem-Fundament mit `src/styles/tokens.css` und `src/styles/global.css` war vorhanden. Die Containerbreiten und Abstandsskala waren bereits als Design-Tokens definiert. Ein `check`-Script und die benoetigten Typecheck-Abhaengigkeiten waren zu Beginn dieser Umsetzung bereits im Arbeitsstand sichtbar und wurden mit `npm install --save-dev @astrojs/check typescript` konsistent bestaetigt.

## Umsetzung

`src/components/ui/Container.astro` wurde angelegt. Die Komponente rendert ein neutrales `div`, setzt eine maximale Inhaltsbreite, zentriert sich horizontal, ergaenzt responsive horizontale Innenabstaende und rendert ihren Slot.

Es wurden keine Seiten zu Demonstrationszwecken veraendert und keine weiteren Komponenten angelegt.

## Betroffene Dateien

- `package.json`
- `package-lock.json`
- `src/components/ui/Container.astro`
- `docs/06-development-workflow.md`
- `docs/implementation/002-design-system-foundation.md`
- `docs/implementation/003-container-component.md`

## Entscheidungen

Die Komponente gehoert zu `src/components/ui/`, weil sie ein kleiner generischer Grundbaustein ist und keine globale Seitenstruktur verantwortet. Eine polymorphe `as`-Prop wurde bewusst nicht eingefuehrt. Semantik wie `main`, `section` oder `article` bleibt Aufgabe der aufrufenden Komponente.

Fuer responsive Seitenabstaende werden vorhandene Abstandstokens direkt per `clamp()` verwendet. Es wurde kein neues Layout-Token eingefuehrt, weil die bestehende Skala ausreicht.

## Oeffentliche Schnittstelle

```ts
type ContainerSize = "sm" | "md" | "lg" | "xl";

interface Props {
  size?: ContainerSize;
  class?: string;
}
```

Der Standardwert fuer `size` ist `"xl"`. Die optionale `class`-Prop erlaubt gezielte Zusatzklassen, ohne die Kernverantwortung des Containers zu erweitern.

Beispiel:

```astro
---
import Container from "../components/ui/Container.astro";
---

<main>
  <Container>
    <h1>Baumpflege vom Fachbetrieb</h1>
  </Container>
</main>
```

Weiteres Beispiel:

```astro
<Container size="md" class="example-class">
  <p>Schmalerer Inhaltsbereich</p>
</Container>
```

## Unterstuetzte Varianten

Unterstuetzt werden ausschliesslich:

- `sm`
- `md`
- `lg`
- `xl`

Die Varianten werden explizit auf CSS-Klassen abgebildet. Neue Groessen duerfen nicht spontan in einzelnen Seiten erfunden werden.

## Styling und verwendete Tokens

Verwendet werden:

- `--container-sm`
- `--container-md`
- `--container-lg`
- `--container-xl`
- `--space-4`
- `--space-8`

Der Container setzt `width: 100%`, `margin-inline: auto`, eine groessenabhaengige `max-width` und responsive horizontale Innenabstaende.

## Barrierefreiheit

Die Komponente setzt keine ARIA-Attribute, beeinflusst keine Fokusreihenfolge und taeuscht keine semantische Struktur vor. Die semantische Verantwortung liegt bei der aufrufenden Komponente.

## Agentenfaehigkeit

Die oeffentliche API ist klein und strikt typisiert. Die erlaubten Groessen sind begrenzt und deterministisch. Ein spaeterer Agent kann die Container-Groesse kontrolliert aendern. Neue Groessen duerfen nicht ohne dokumentierte Entscheidung eingefuehrt werden. Aenderungen an Variantennamen gelten als potenziell brechend.

## Validierung

- `npm install --save-dev @astrojs/check typescript` wurde ausgefuehrt und meldete `up to date`.
- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.

## Offene Punkte

- Es gibt noch keine `Section`-Komponente.
- Es gibt noch keine weiteren UI-Basiskomponenten wie `Heading` oder `Button`.
- Die vorhandene Astro-Starterseite wurde nicht bereinigt, weil dies nicht Teil dieser Aufgabe war.

## Naechster Schritt

Als naechster Schritt sollte eine grundlegende `Section`-Komponente implementiert werden, die `Container` intern verwenden kann, ihn aber nicht zwingend immer verwenden muss.
