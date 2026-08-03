# 024 - Vollstaendiger Website-Migrationsaudit

## 1. Ziel

Diese Iteration erstellt eine verbindliche technische und inhaltliche Migrationsplanung fuer die bestehende Website von Baumpflege Busse GmbH. Es wurden keine fehlenden Seiten implementiert, keine funktionierenden Seiten zurueckgebaut und keine neue generische Architektur auf Vorrat entwickelt.

## 2. Gelesene Projektquellen

Gelesen wurden:

- `AGENTS.md`
- `README.md`
- `docs/project-plan.md`
- `docs/01-architecture.md`
- `docs/03-design-system.md`
- `docs/04-components.md`
- `docs/07-agent-readiness.md`
- vorhandene Implementierungsnotizen `022-first-client-homepage.md` und `023-services-page.md`
- `src/config/site.ts`
- `src/schemas/site-config.ts`
- `src/layouts/Layout.astro`
- `src/components/layout/Header.astro`
- `src/components/layout/Footer.astro`
- vorhandene Komponenten unter `src/components/`
- vorhandene Seiten unter `src/pages/`
- `src/styles/tokens.css`
- `src/styles/global.css`
- `package.json`

`git status --short` war vor der Dokumentationsaenderung sauber.

## 3. Gepruefter Projektstand

Vorhandene Routen:

- `/`
- `/leistungen`
- `/impressum`
- `/datenschutz`

Vorhandene Hauptnavigation:

- Startseite -> `/`
- Leistungen -> `/leistungen`
- Ueber uns -> `/#ueber-uns`
- Kontakt -> `/#kontakt`

Der Header rendert eine flache Navigation aus `siteConfig.navigation`. Dropdowns oder Disclosure-Menues werden aktuell nicht unterstuetzt.

Bekannte Release-Blocker:

- `/impressum` ist technischer Platzhalter und nicht rechtlich freigegeben.
- `/datenschutz` ist technischer Platzhalter und nicht rechtlich freigegeben.
- echte Bilder fehlen.
- mehrere Zielseiten fehlen.
- Startseite und Leistungsuebersicht sind inhaltlich noch gegenueber der Altwebsite gekuerzt.

## 4. Analysierte Quellwebsite

Analysiert wurde ausschliesslich `https://www.baumpflege-busse.de/`. Interne Navigation und relevante Inhaltslinks fuehren auf:

- Startseite
- Leistungen
- Ueber uns
- Maschinenpark
- Partner
- Karriere
- Kontakt
- Impressum
- Datenschutzerklaerung
- elf Leistungsdetailseiten inklusive Sturmschadenservice und Zaunbau

Die Datenschutzroute der Altwebsite lautet `/datenschutzerklaerung/`, nicht `/datenschutz/`.

## 5. Zusaetzliche Erkenntnisse

- Die alte Navigation enthaelt eine Leistungsdetailseite `24-Stunden Sturmschaedenbeseitung`; die neue Route soll als `/leistungen/sturmschadenservice` korrigiert und dauerhaft geplant werden.
- Die alte Navigation enthaelt `/leistungen/zaunbau/`; beim Audit war der vollstaendige Quellinhalt nicht belastbar abrufbar. Zaunbau bleibt als geplante Seite erhalten und muss vor Implementierung inhaltlich nachgefasst werden.
- Die alte Maschinenparkseite enthaelt eine interne Redaktionsnotiz `=Verlinkung zur Verkauf von Hackschnitzel Seite`; diese darf nicht sichtbar uebernommen werden.
- Alte Rechts- und Footerangaben enthalten Schreibfehler und moegliche Widersprueche zwischen `Inh.` und GmbH/Geschaeftsfuehrer.

## 6. Dokumentationsaenderungen

Neu angelegt:

- `docs/content-migration.md`
- `docs/implementation/024-full-site-migration-audit.md`

Aktualisiert:

- `README.md`
- `docs/project-plan.md`

## 7. Architektur-Empfehlung

Die Leistungsdetailseiten sollen ueber eine gemeinsame statische Astro-Dynamic-Route umgesetzt werden:

- typisierte Service-Daten in einem zentralen Datenmodul.
- `getStaticPaths` fuer elf Zielrouten.
- gemeinsames Detailseitenlayout.
- Uebersichtsseite `/leistungen` aus denselben Daten speisen.
- individuelle Abschnittsdaten je Service statt elf kopierter Astro-Dateien.

Keine neue Dependency, kein CMS, kein Page Builder und keine Section Registry.

## 8. Naechste Implementierungsaufgabe

Als naechste Aufgabe sollte die Content-Datenstruktur fuer Services und Qualifikationen angelegt und die statische Service-Detailseitenarchitektur vorbereitet werden. Danach koennen die elf Leistungsdetailseiten Seite fuer Seite umgesetzt werden, ohne die Grundsatzentscheidung erneut treffen zu muessen.
