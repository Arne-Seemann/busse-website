# 018 - Section-Architektur und Hero

## Ziel

Diese Iteration legt die Section-Architektur des Blueprints fest und implementiert mit `Hero` die erste hochwertige, produktionsnahe Section.

## Ausgangslage

Das Projekt enthielt bereits Primitives wie `Heading`, `ButtonLink` und `Card`, Layout-Komponenten wie `Header`, `Footer`, `Container` und die generische `Section`, aber noch keinen festen Ort fuer vollstaendige Seitenabschnitte. Die Startseite enthielt einen lokal gebauten Hero-Bereich.

## Betroffene Dateien

Angelegt:

- `src/components/sections/Hero.astro`
- `docs/04-components.md`
- `docs/implementation/018-section-architecture-and-hero.md`

Geaendert:

- `src/components/ui/Section.astro`
- `src/pages/index.astro`
- `docs/01-architecture.md`
- `docs/02-project-structure.md`
- `docs/03-design-system.md`
- `docs/07-agent-readiness.md`
- `AGENTS.md`

## Abgrenzung

Primitives bleiben kleine generische Bausteine. Layout-Komponenten organisieren Struktur und Seitenrahmen. Sections sind vollstaendige Seitenabschnitte mit klarer Inhaltsaufgabe und duerfen Primitives sowie Layout-Komponenten zusammensetzen.

## Ordnerstruktur

Neue Sections liegen unter:

```text
src/components/sections/
```

Bestehende Komponenten wurden nicht verschoben, damit die Iteration klein und rueckwaertskompatibel bleibt.

## Gemeinsame Variantensprache

Neue Sections verwenden:

```ts
type SectionTone = "default" | "muted" | "accent" | "dark";
type SectionSpacing = "compact" | "default" | "large";
```

`Section.astro` wurde minimal erweitert und behaelt alte Werte wie `background="primary"` sowie `spacing="md"` fuer vorhandene Aufrufe bei.

## Hero-Props

Der Hero verwendet lokale Typen fuer `HeroLayout`, `HeroAction` und `HeroImage`. Aktionen nutzen die vorhandenen `ButtonLink`-Varianten `primary`, `secondary` und `ghost`; es wurde keine zweite Button-Sprache eingefuehrt.

## Hero-Layouts

Unterstuetzt werden:

- `centered`
- `split`
- `split-reversed`

Ohne Bild wird ein Split-Layout robust als `centered` gerendert. Mit Bild und ohne explizites Layout ist `split` der Standard.

## Semantik und Heading

Der Hero rendert ueber die bestehende `Heading`-Komponente ein sichtbares `h1`. Die Section ist fuer Seiteneinstiege gedacht; weitere Sections sollen danach normalerweise mit `h2` beginnen.

## Action-Modell

Es gibt maximal zwei Aktionen: `primaryAction` und `secondaryAction`. Beide werden mit `ButtonLink` gerendert. Leere Labels oder Links fuehren zu einem klaren Entwicklungsfehler.

## Bildmodell

Ein Bild ist optional. Wenn es gesetzt ist, muss `alt` nicht leer sein. Das Bild wird als echtes `<img>` gerendert, mit `loading="eager"`, `decoding="async"`, optionalen intrinsischen Massen und responsivem Rahmen.

## Tone-Varianten

`default`, `muted`, `accent` und `dark` werden ueber die erweiterte `Section`-Komponente und bestehende Tokens umgesetzt. Fuer dunkle und akzentuierte Flaechen ergaenzt der Hero lokale Kontrastregeln fuer Text und Ghost-Aktionen.

## Spacing-Varianten

`compact`, `default` und `large` steuern den aeusseren vertikalen Section-Abstand. Interne Hero-Abstaende bleiben stabil.

## Responsives Verhalten

Mobil ist der Hero einspaltig und zeigt Text vor Bild. Ab mittleren Viewports verwendet ein Hero mit Bild ein Grid. Aktionen duerfen umbrechen und werden auf sehr kleinen Viewports vollbreit.

## Styling

Komponentenspezifische Styles liegen in `Hero.astro`. Es wurden keine neuen globalen Tokens, keine neuen Abhaengigkeiten und kein Client-JavaScript eingefuehrt.

## Integration in die Homepage

Der bisher manuell gebaute Hero in `src/pages/index.astro` wurde durch `Hero` ersetzt. Das alte lokale Hero-CSS wurde entfernt. Die weiteren Demo-Sections bleiben bestehen.

## Accessibility

Der Hero erzeugt genau ein `h1` auf der Demo-Startseite, verwendet echte Links fuer CTAs, benoetigt Alt-Text fuer Bilder und setzt kein unnoetiges ARIA. Die DOM-Reihenfolge bleibt mobil Text vor Bild.

## Agentenfaehigkeit

Agenten sollen vorhandene Sections kombinieren, bevor sie neue erstellen. Neue Varianten duerfen nur bei wiederkehrendem Bedarf entstehen. Kundendaten duerfen nicht in generische Sections eingebaut werden.

## Validierung

Vorgesehen sind:

```bash
npm run check
npm run build
npm run check:placeholders
npm run check:release
```

`check:release` bleibt im unveraenderten Blueprint erwartbar fehlschlagend, weil bekannte Platzhalter bestehen.

## Grenzen

Der Hero ist keine Section-Registry, kein Page-Builder und kein Content-Schema. Er erzeugt keine Texte, beschafft keine Bilder und modelliert keine branchenspezifischen Varianten.

## Offene Punkte

- Weitere Sections muessen anhand realer Wiederholungsmuster entstehen.
- Visuelle Detailabstimmung kann nach ersten Kundeninhalten noetig werden.
- Automatisierte visuelle Tests existieren noch nicht.

## Naechster Schritt

Als naechste Section bietet sich `FeatureGrid` an, weil die bestehende Demo-Startseite bereits eine Card-Reihe mit Vorteilen beziehungsweise Leistungen enthaelt.
