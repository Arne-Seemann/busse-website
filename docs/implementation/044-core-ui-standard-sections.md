# 044 Core UI und Standard Sections

## Grundlage

Diese Umsetzung folgt `docs/blueprint-extraction-report.md`, `docs/implementation/043-blueprint-config-init-foundation.md`, `docs/03-design-system.md` und `docs/04-components.md`. `docs/blueprint-extraction-decisions.md` war im Projektstamm nicht vorhanden und konnte daher nicht gelesen werden.

## Vorherige Kopplungen

- `FeatureGrid` baute Full-Card-Link-Verhalten selbst nach und hielt Linktext, Pfeil, Hover und Focus in Section-spezifischem CSS.
- `Card` war nur eine Wrapper-Karte und konnte Single-Destination-Cards nicht selbst ausdruecken.
- Dunkle CTA-Flaechen nutzten vor allem die Legacy-Klasse `site-cta-panel`; eine generische Standard-Section fehlte.
- Gemeinsame Variantentypen fuer Section- und Card-APIs waren lokal dupliziert.
- Card-Schatten enthielten eigene Shadow-Werte statt vorhandene semantische Shadow-Tokens zu verwenden.

## Komponentenentscheidungen

- `Container`: unveraendert gelassen. Die API ist klein und setzt nur Breite/Padding.
- `Section`: generalisiert. Die gemeinsame Variantensprache wird aus `src/types/component-variants.ts` bezogen; `as` erlaubt semantische Root-Elemente ohne neue Layoutlogik.
- `Heading`: unveraendert gelassen. Semantisches Level und visuelle Groesse sind bereits getrennt.
- `Button`: unveraendert gelassen. Native Button-Aktionen bleiben von Links getrennt.
- `ButtonLink`: unveraendert gelassen. Link-CTA bleibt eigenes natives `<a>`.
- `Card`: generalisiert. `href`, `linkLabel`, `target`, `rel` und `ariaLabel` bilden Single-Destination-Cards ab; Informationskarten bleiben ohne `href`.
- `Hero`: uebernommen, nur gemeinsame Typen verwendet. Bild, Eyebrow und bis zu zwei CTAs sind optional beziehungsweise begrenzt modelliert.
- `FeatureGrid`: generalisiert. Die Section nutzt jetzt die Full-Card-Link-API von `Card` statt eigene Linkstruktur zu duplizieren.
- `ImageText`: uebernommen, nur gemeinsame Typen verwendet.
- `CtaPanel`: neu eingefuehrt als generische, containergebundene CTA-Section ohne Business-Annahmen.

## Designsystem

Ergaenzt wurden semantische Dark-Surface-Tokens fuer inverse Flaechen und Textabstufungen. Button-Regeln koennen dadurch `section--tone-dark`, `section--tone-accent`, `cta-panel--tone-dark` und bestehende `site-cta-panel`-Verwendungen bedienen, ohne Inlinefarben zu setzen.

Card-Interaktionen liegen in `Card.astro`: Hover, Focus, Pointer, Pfeil und Full-Card-Link. Sections sollen diese Mechanik nicht nochmals implementieren.

## Accessibility

- Full-Card-Links sind native `<a>`-Elemente und vollstaendig per Tastatur fokussierbar.
- `Card` setzt fuer Linkkarten einen sichtbaren `:focus-visible`-Zustand.
- `FeatureGrid` erzeugt keine verschachtelten Links mehr fuer Single-Destination-Cards.
- `Hero`, `FeatureGrid`, `ImageText` und `CtaPanel` verwenden sichtbare Ueberschriftenhierarchien ueber `Heading`.
- Bildpflicht und Alttextvalidierung in `Hero` und `ImageText` bleiben erhalten.

## Rueckwaertskompatibilitaet

Bestehende `FeatureGrid`-Daten mit `href` und optionalem `linkLabel` bleiben gueltig. Das gerenderte Linkmodell aendert sich von Textlink innerhalb der Karte zu vollflaechiger Linkkarte. Bestehende `Section`-Props `background` sowie Spacing-Werte `sm`, `md`, `lg` bleiben kompatibel.

Legacy-Verwendungen von `site-cta-panel` wurden nicht entfernt. `CtaPanel` ist die neue generische Standard-Section fuer kuenftige Verwendungen.

## Sicherheitsgrenzen

Diese Phase schreibt keine Inhalte, erzeugt keine Routen, aendert keine SEO-Architektur, fuehrt keine Formulare, kein CMS, keine Module und keine neuen Dependencies ein. Es wurden keine Kundendaten aus dem Baumpflege-Projekt in generische Komponenten uebernommen.

## Bewusst nicht umgesetzt

- Keine Header- oder Footer-Ueberarbeitung.
- Keine Content-Migration auf `CtaPanel`.
- Keine Service-Schema- oder Routing-Arbeit.
- Keine Motion-Extraktion.
- Keine neue Komponenten-Registry oder Page-Builder-Struktur.

## Offene Punkte

- Bestehende Seiten nutzen teilweise weiterhin `site-cta-panel`; eine spaetere, separate Content-/Section-Migration kann diese Stellen auf `CtaPanel` umstellen.
- Seitenspezifische Styles fuer alte `feature-card__link`-Selektoren sind in bestehenden Seiten noch vorhanden und sollten bei einer spaeteren Seitenbereinigung entfernt werden.
- Die allgemeine Farbpalette bleibt die bestehende Projektpalette; Phase 2 hat nur semantische Mechaniken ergaenzt.
