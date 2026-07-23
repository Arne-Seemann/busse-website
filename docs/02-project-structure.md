# Projektstruktur

## `src/`

Enthaelt den Quellcode der oeffentlichen Website.

## `src/components/`

Enthaelt wiederverwendbare Komponenten. Komponenten werden nach Verantwortung in Unterverzeichnisse einsortiert.

## `src/components/ui/`

Kleine, generische UI-Grundbausteine wie Buttons, Links, Icons, Listen oder einfache Anzeigeelemente.

## `src/components/layout/`

Komponenten fuer globale Seitenstruktur wie Header, Navigation, Footer oder wiederkehrende Seitenrahmen. Der aktuelle `Header.astro` rendert die konfigurierte Marke, Hauptnavigation und den Standard-CTA. Der aktuelle `Footer.astro` rendert Marke, Beschreibung, Footer-Navigation, Kontaktinformationen, optionale Adresse, rechtliche Platzhalterlinks und Copyright als wiederkehrenden Seitenbereich.

## `src/components/forms/`

Formulare, Formularfelder, Validierungsanzeigen und zusammenhaengende Formularbereiche.

## `src/components/blocks/`

Groessere, redaktionell einsetzbare Inhaltsbereiche, die aus UI- und Layout-Bausteinen zusammengesetzt werden koennen.

## `src/config/`

Validierte globale Projekt- und Website-Konfiguration, zum Beispiel Metadaten, Kontakt, Navigation und Standard-CTA.

## `src/content/`

Strukturierte Inhalte der Website. Hier sollen spaeter Seiten, Leistungen, Referenzen, Standorte, FAQs, Bewertungen, Medienmetadaten und weitere redaktionelle Inhalte abgelegt werden.

## `src/layouts/`

Astro-Layouts fuer Seitentemplates und uebergeordnete HTML-Strukturen.

## `src/lib/`

Wiederverwendbare Hilfsfunktionen, Datenzugriffe und projektinterne Logik ohne direkte Darstellung.

## `src/pages/`

Astro-Seiten und Routen. Dateien in diesem Verzeichnis definieren die oeffentlich erreichbaren URLs.

## `src/schemas/`

TypeScript- beziehungsweise Zod-Schemas fuer Inhaltsdaten, Props und validierbare Datenstrukturen.

## `src/styles/`

Globale Styles, Design-Tokens und projektweite Styling-Grundlagen, sobald sie definiert sind.

## `src/types/`

Gemeinsame TypeScript-Typen, die nicht eindeutig zu einem einzelnen Schema oder Modul gehoeren.

## `docs/`

Technische Projektdokumentation, Architekturregeln und Arbeitsablaeufe.

## `docs/decisions/`

Architecture Decision Records fuer wesentliche technische Entscheidungen.

## `docs/implementation/`

Fortlaufende Dokumentation einzelner Umsetzungsschritte.

## `project-input.example.json`

Versionierte neutrale Beispiel-Eingabe fuer den dateibasierten Projektinitialisierer. Konkrete Arbeitskopien wie `project-input.json` sind standardmaessig ignoriert und werden nicht als dauerhafte Quelle der Wahrheit behandelt.

## Section-Komponenten

Vollstaendige Seitenabschnitte liegen unter:

```text
src/components/sections/
```

Aktueller Stand:

```text
src/components/sections/Hero.astro
```

Der bestehende Ordner `src/components/ui/` bleibt der aktuelle Ablageort fuer Primitives und kleine Layoutbausteine. Bestehende Komponenten werden nicht nur aus kosmetischen Gruenden verschoben.
