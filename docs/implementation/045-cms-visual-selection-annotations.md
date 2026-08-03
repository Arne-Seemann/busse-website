# 045 CMS Visual Selection Annotations

## Kontext

Die Website wurde fuer eine spaetere visuelle Auswahl durch ein lokales KI-CMS vorbereitet. Sichtbare Startseitenbereiche und editierbare Einzelelemente erhalten stabile `data-cms-*` Attribute. Die Attribute sind reine Metadaten und veraendern keine Inhalte, Styles oder Laufzeitlogik.

## Umsetzung

- `Layout` rendert optional `data-cms-page-source` am `body` fuer die jeweilige Seitenquelle.
- `Section` rendert optionale Bereichs-Metadaten am tatsaechlichen aeusseren HTML-Element.
- `Hero`, `FeatureGrid` und `ImageText` geben CMS-Metadaten nur aus, wenn ein expliziter `cmsId` uebergeben wird.
- Die Startseite annotiert Hero, Leistungsuebersicht, Ueber-uns-/Vertrauensbereich, Kompetenzbereich, weitere Einblicke, Regionalbereich, Abschluss-CTA und Footer.
- Der Footer nutzt `src/config/site.ts` als Datenquelle, weil seine Inhalte aus der zentralen Website-Konfiguration stammen.

## Grenzen

Es wurde keine CMS-Bridge, keine neue Komponente und keine neue Abhaengigkeit ergaenzt. Rechtliche und inhaltliche Platzhalter bleiben unveraendert und benoetigen weiterhin fachliche beziehungsweise menschliche Freigabe.