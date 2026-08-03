# 042 Motion-Polish

## Ziel

Die Website wurde um eine dezente Motion-Schicht erweitert. Die Animationen dienen der Orientierung und Wertigkeit, nicht der Unterhaltung. Es wurden keine Inhalte, Seitenstrukturen oder Abhaengigkeiten ergaenzt.

## Verwendete Animationen

- Scroll-Reveal fuer markierte Content-Bloecke, Bilder, Cards und CTA-Panels.
- Bewegung: `opacity: 0` nach `1` und `translateY(22px)` nach `0`.
- Dauer: `520ms` ueber `--duration-reveal`.
- Easing: `ease-out` ueber `--easing-reveal`.
- Bilder blenden zusaetzlich mit `scale(0.98)` nach `scale(1)` ein.
- CTA-Panels nutzen nur Fade und vertikale Bewegung, ohne Scale.
- Karten in gemeinsamen Grids erhalten einen kleinen Stagger von `80ms` pro Karte, begrenzt auf maximal `300ms`.
- Bild-Hover skaliert das Bild maximal auf `1.02`.
- Klickbare Karten heben sich per staerkerem Shadow und `translateY(-0.25rem)` ab.
- Navigationslinks nutzen eine ruhige Underline-Transition ueber `transform`.

## Performance-Konzept

Die Scroll-Reveals werden ueber `IntersectionObserver` gesteuert und starten nur einmal. Animiert werden ausschliesslich `opacity` und `transform`. Es gibt keine Scroll-Events, keine Parallax-Effekte, keine Page Transitions und keine neue Animationsbibliothek.

Der Stagger wird beim Initialisieren als CSS Custom Property `--motion-delay` gesetzt. Die Bewegung bleibt dadurch CSS-getrieben und future-proof fuer weitere Card-Grids.

## Prefers Reduced Motion

`prefers-reduced-motion: reduce` wird zweifach respektiert:

- Das Layout aktiviert die Motion-Klasse vorab nur, wenn keine reduzierte Bewegung gewuenscht ist.
- CSS und Utility stellen Reveal-, Hover-Move-, Stagger- und Bildanimationen bei reduzierter Bewegung sofort sichtbar und ohne Bewegung dar.

## Wiederverwendbarkeit

Die zentrale Utility liegt in `src/scripts/motion.ts`. Wiederverwendbare Markierungen sind:

- `motion-reveal`
- `data-motion="block"`
- `data-motion="image"`
- `data-motion="cta"`
- `motion-image-hover`

`Card.astro` markiert Karten automatisch. `site-cta-panel` wird automatisch als CTA-Reveal erkannt. Bildcontainer werden ebenfalls zentral vorbereitet, ohne Seitencode zu duplizieren.

## Betroffene Komponenten

- `Layout.astro`: bindet die Motion-Utility ein und setzt die Motion-Basisklasse.
- `Card.astro`: automatische Reveal-Markierung und geschaerftes Hover-/Focus-Feedback.
- `Hero.astro`: Reveal fuer Text und Bild sowie dezenter Bild-Hover.
- `ImageText.astro`: Reveal fuer Text- und Bildspalte.
- `ServiceContent.astro`: Reveal fuer gemeinsame Leistungsdetail-Inhalte und Bild/Text-Bloecke.
- `Header.astro`: aktive Navigation mit transform-basierter Underline-Transition.
- `global.css` und `tokens.css`: zentrale Motion-Tokens und Utility-Styles.

## Bewusst nicht umgesetzt

Nicht umgesetzt wurden Parallax, Bounce, Rotation, Count-Ups, Typing-Effekte, Scroll-Jacking, SPA-Seitenwechsel oder neue Animationsabhaengigkeiten.