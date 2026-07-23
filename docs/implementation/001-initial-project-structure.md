# 001: Initiale Projektstruktur

## Ziel des Schritts

Dieser Schritt legt die grundlegende Projekt- und Dokumentationsstruktur fuer eine Astro-basierte Website eines Baumpflegebetriebs an. Es werden keine fertigen Website-Komponenten und kein visuelles Design implementiert.

## Angelegte Dateien und Verzeichnisse

Angelegt beziehungsweise vorbereitet wurden:

- `src/components/blocks/`
- `src/components/forms/`
- `src/components/layout/`
- `src/components/ui/`
- `src/content/`
- `src/layouts/`
- `src/lib/`
- `src/pages/`
- `src/schemas/`
- `src/styles/`
- `src/types/`
- `docs/decisions/`
- `docs/implementation/`
- `AGENTS.md`
- `docs/00-project-overview.md`
- `docs/01-architecture.md`
- `docs/02-project-structure.md`
- `docs/03-design-system.md`
- `docs/04-component-guidelines.md`
- `docs/05-content-model.md`
- `docs/06-development-workflow.md`
- `docs/07-agent-readiness.md`
- `docs/decisions/ADR-001-use-astro.md`
- `docs/implementation/001-initial-project-structure.md`

Leere Verzeichnisse werden mit `.gitkeep`-Dateien erhalten, sofern sie noch keine Projektdateien enthalten.

## Getroffene Entscheidungen

Astro bleibt das Standard-Framework fuer die oeffentliche Website. Inhalte, Darstellung, Schemas, Hilfslogik und Typen werden getrennt. Die Struktur ist auf spaetere schema-validierte Inhalte und agentenfreundliche, kleine Aenderungen vorbereitet.

Das spaetere Agentensystem wird in diesem Schritt nicht implementiert.

## Durchgefuehrte Pruefungen

Die verfuegbaren Scripts wurden aus `package.json` ermittelt. Ein eigenes Typecheck-Script ist aktuell nicht vorhanden.

## Offene Punkte

- Inhalts-Schemas muessen noch definiert werden.
- Designsystem-Werte muessen noch festgelegt werden.
- Erste Layouts, Seiten und Komponenten muessen noch implementiert werden.
- Ein explizites Typecheck-Script kann spaeter ergaenzt werden, falls der Workflow dies erfordert.

## Naechster empfohlener Schritt

Als naechster Schritt sollten die grundlegenden Inhalts-Schemas fuer Seiten, Leistungen, Referenzen, Standorte, FAQs, Bewertungen, Medien und globale Unternehmensdaten entworfen werden.
