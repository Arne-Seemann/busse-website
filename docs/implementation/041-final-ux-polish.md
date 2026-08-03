# 041 Finaler UX- und Design-Polish

## Ausgangslage

Die Website war gestalterisch weitgehend abgeschlossen. Im finalen Review fielen vor allem kontrastarme Outline-Buttons auf dunklen CTA-Flächen, uneinheitliche Abschluss-CTA-Flächen und Karten auf, bei denen nur der kleine Textlink statt der gesamten Karte anklickbar war.

## Dark-Surface-Button-Variante

Die bestehenden Buttonvarianten wurden nicht dupliziert. Stattdessen greifen zentrale Kontextregeln fuer dunkle Flaechen:

- `section--tone-accent`
- `section--tone-dark`
- `site-cta-panel`
- dunkle Hero-Tones

Secondary- und Ghost-Buttons erhalten dort weisse Schrift und eine weisse Border. Hover und Tastatur-Fokus wechseln auf eine helle Flaeche mit dunkelgruenem Text. Helle Seitenbereiche bleiben unveraendert.

## Vereinheitlichung der CTA-Baender

Die dunklen Abschluss-CTAs vor dem Footer wurden auf ein gemeinsames `site-cta-panel` umgestellt. Die Flaeche liegt nun innerhalb der normalen Section und nimmt nicht mehr die volle Browserbreite ein.

Das Panel verwendet die bestehende dunkelgruene Grundfarbe, die zentrale Containerbreite, abgerundete Ecken, dezentes Shadowing und die bereits etablierte Innenabstandslogik der Startseite.

## Vollstaendig klickbare Karten

Karten, die ausschliesslich auf genau eine Zielseite fuehren, sind nun vollflaechig klickbar:

- FeatureGrid-Karten mit `href`
- verwandte Leistungskarten auf Leistungsdetailseiten

Der bisherige Linktext bleibt sichtbar. Zusaetzlich erhalten klickbare Karten ein dekoratives Pfeilzeichen mit `aria-hidden="true"`. Reine Informationskarten, Formulare und Karten mit mehreren unabhaengigen Aktionen bleiben unveraendert.

## Accessibility

Die vollflaechigen Karten verwenden ein einzelnes Linkelement und vermeiden verschachtelte Links. Kartentitel bleiben als Ueberschriften ausgezeichnet. Tastatur-Fokus ist sichtbar, und Fokus loest dasselbe visuelle Feedback wie Hover aus.

Die Dark-Surface-Buttons kommunizieren ihren Zustand nicht rein ueber Farbe: Border, Flaeche und Textkontrast wechseln gemeinsam. Die Pointer- und Focus-Zustaende bleiben konsistent mit den vorhandenen Komponenten.

## Hover- und Focus-Verhalten

Interaktive Karten nutzen weiterhin die bestehende Card-Komponente. Das Hover-/Focus-Verhalten wurde dezent geschaerft:

- leicht staerkerer Shadow
- minimale vertikale Bewegung
- Pointer-Cursor
- Pfeilbewegung um wenige Pixel
- Bewegungsdauer im vorhandenen 150-200-ms-Rahmen
- Reduced-Motion-Regel bleibt erhalten

## Bewusst unveraendert

Nicht angepasst wurden Inhalte, Navigationsstruktur, Footer-Inhalte, Farbwelt, Typografie, neue Komponenten oder neue visuelle Motive. Karten ohne eindeutiges einzelnes Ziel bleiben Informationskarten.