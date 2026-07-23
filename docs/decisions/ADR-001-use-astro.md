# ADR-001: Astro als Website-Framework

## Status

Accepted

## Kontext

Die Website ist eine ueberwiegend statische, contentgetriebene Unternehmenswebsite fuer einen Baumpflegebetrieb. Sie soll schnell laden, gut wartbar sein und spaeter strukturierte Inhaltsaenderungen durch definierte Agentenoperationen ermoeglichen.

Das Projekt benoetigt eine klare Trennung zwischen Inhalten, Darstellung, Schemas und wiederverwendbaren Komponenten. Clientseitige Interaktivitaet ist nicht der Standardfall.

## Entscheidung

Astro wird als Website-Framework verwendet. Astro-Komponenten sind der Standard fuer Seiten, Layouts und wiederverwendbare Komponenten. Statisches Rendering ist der Ausgangspunkt.

Zusaetzliche Client-Frameworks werden nur bei tatsaechlichem Bedarf an clientseitiger Interaktivitaet eingesetzt.

## Konsequenzen

Die Website kann mit wenig clientseitigem JavaScript ausgeliefert werden. Inhalte und Komponenten koennen strukturiert aufgebaut und spaeter durch Schemas validiert werden. Previews und Builds bleiben gut reproduzierbar.

Entwicklerinnen, Entwickler und spaetere Agenten muessen die Astro-Projektstruktur respektieren. Neue interaktive Inseln brauchen eine konkrete Begruendung.

## Alternativen

Next.js oder andere Full-Stack-Frameworks waeren sinnvoll, wenn das Projekt spaeter eine umfangreiche Anwendung mit serverseitiger Nutzerlogik, stark dynamischen Datenfluesse, Authentifizierung oder komplexen Dashboards direkt im selben Frontend benoetigt.

Eine solche Anwendung kann spaeter ergaenzt werden, beispielsweise als getrennte Verwaltungsoberflaeche. Die oeffentliche Website bleibt davon getrennt, solange sie ueberwiegend statisch und contentgetrieben ist.
