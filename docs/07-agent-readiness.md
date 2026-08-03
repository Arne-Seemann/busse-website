# Agent Readiness


## Ziel

Das Repository soll so vorbereitet werden, dass spaetere Agenten Inhalte kontrolliert, nachvollziehbar und reproduzierbar bearbeiten koennen.


## Vorbereitende Prinzipien

- Inhalte werden strukturiert statt fest in Komponenten abgelegt.
- Seiten und Inhaltsbloecke erhalten spaeter stabile IDs.
- Dateien und Medien werden deterministisch abgelegt.
- Inhaltsformen werden durch klar definierte Schemas beschrieben.
- Builds muessen reproduzierbar sein.
- Aenderungen sollen klein, kontrollierbar und reviewbar bleiben.
- Die Git-Historie bleibt die Grundlage fuer Nachvollziehbarkeit und Freigaben.
- Vor einer Veroeffentlichung soll eine Preview erzeugt werden.
- Es erfolgt keine direkte Produktion ohne menschliche Freigabe.




## Projektinitialisierung durch Agenten

Agenten muessen bei der Ableitung neuer Kundenprojekte `docs/initialization.md` befolgen. Sie duerfen nur bereitgestellte oder ueberpruefbare Projektdaten verwenden, fehlende Pflichtdaten nicht raten und im normalen Initialisierungsvorgang nur die dokumentierte Allowlist veraendern.

Navigation und Standard-CTA muessen auf vorhandene oder bestaetigte Ziele verweisen. Rechtsseiten bleiben bis zur Freigabe Platzhalter mit `noindex`. Ein technisch initialisiertes Projekt ist nicht automatisch veroeffentlichungsbereit. Bereits kundenspezifische Werte duerfen nicht still ueberschrieben werden.
## Automatisierte Platzhalterpruefung

Ein spaeterer Agent soll vor einer Veroeffentlichungsfreigabe `npm run check:release` ausfuehren. Treffer duerfen nicht lediglich unterdrueckt oder durch Entfernen der Regel versteckt werden. Sie muessen durch tatsaechliche projektspezifische Werte oder freigegebene Inhalte behoben werden.

Aenderungen an Pruefregeln muessen dokumentiert und begruendet werden. Ein erfolgreiches Ergebnis ersetzt keine menschliche Freigabe. Falls spaeter maschinenlesbare Platzhaltermarker eingefuehrt werden, duerfen sie nur entfernt werden, wenn der zugehoerige Platzhalter vollstaendig ersetzt wurde.

## Abgrenzung

Das Agentensystem ist noch nicht Bestandteil des aktuellen Entwicklungsumfangs. Diese Dokumentation beschreibt nur Anforderungen an die Website-Struktur, damit ein solches System spaeter verlaesslich angebunden werden kann.

## Projektinitialisierungsschema

Vor spaeteren automatisierten Schreiboperationen fuer eine Projektinitialisierung muessen Eingabedaten mit `projectInitializationSchema` aus `src/schemas/project-initialization.ts` validiert werden. Ein Agent darf Validierungsfehler nicht durch Abschwaechung des Schemas umgehen und darf bekannte Blueprint-Werte nicht als Kundendaten akzeptieren.

Das Schema verarbeitet nur oeffentliche Website-Daten und technische Projektmetadaten. Geheimnisse, Rechtstexte, Datenschutzbewertungen und redaktionelle Vollstaendigkeit bleiben ausserhalb dieser Eingabevalidierung. Eine erfolgreiche Schema-Validierung bedeutet keine Veroeffentlichungsfreigabe; Repository-Ziele, Platzhalter, Rechtsseiten und menschliche Freigabe muessen weiterhin separat geprueft werden.

## Dateibasierte Initialisierung durch Agenten

Agenten muessen fuer neue Kundenprojekte zuerst den Vorschaumodus ausfuehren:

```bash
npm run init:project -- --input ./project-input.json
```

Der Schreibmodus mit `--write` benoetigt eine ausdrueckliche Arbeitsabsicht. `--force` darf nicht standardmaessig verwendet werden und ist nur nach Pruefung bereits abweichender Zielwerte zulaessig. Folgepruefungen duerfen nicht ohne dokumentierten Grund mit `--skip-validation` uebersprungen werden.

Der Initialisierer darf nur die aktuelle Allowlist `src/config/site.ts` und `package.json` veraendern. Rechtsseiten, Startseiten-Demoinhalte, Schemas, Komponenten, Placeholder-Regeln und Dokumentation bleiben ausserhalb des automatischen Schreibvorgangs. Ein erfolgreicher CLI-Lauf ist keine Veroeffentlichungsfreigabe.

## Beispiel-Eingabe fuer Agenten

Agenten sollen `project-input.example.json` als Strukturvorlage verwenden, aber niemals unveraendert als Kundeneingabe einsetzen. Beispielwerte muessen vollstaendig geprueft und durch bereitgestellte, freigegebene Projektdaten ersetzt werden.

Vor jedem Schreibmodus muss eine Vorschau ausgefuehrt und geprueft werden. Eine lokale `project-input.json` ist eine Arbeitsdatei und keine dauerhaft synchronisierte zweite Quelle der Wahrheit. `--force` und `--skip-validation` sind Ausnahmeoptionen. Nach Aenderung des Paketnamens muss die Lockfile-Synchronisierung geprueft werden.

## Section-Regeln fuer Agenten

Agenten sollen vorhandene Sections kombinieren, bevor sie neue Sections erstellen. Neue Sections muessen eine wiederkehrende, erkennbare Inhaltsaufgabe abbilden und die bestehende Variantensprache verwenden.

Inhalte werden ueber Props oder Slots geliefert. Komponenten duerfen keine Kundendaten erfinden und keine branchenspezifischen Annahmen fest einbauen. Neue Varianten duerfen nur bei echtem wiederkehrendem Bedarf eingefuehrt werden.

Eine komplette Section darf nicht kopiert werden, nur um kleine visuelle Unterschiede zu erzeugen. Pro Seite wird normalerweise genau ein `Hero` mit sichtbarem `h1` verwendet; weitere Sections beginnen in der Regel mit `h2`.
`FeatureGrid` soll fuer gleichwertige Leistungs-, Vorteils-, Kompetenz- oder Einsatzbereichslisten wiederverwendet werden, bevor ein eigenes Card-Grid lokal auf einer Seite gebaut wird. Agenten duerfen keine individuellen Icons, Bilder oder Links erfinden, um FeatureGrid-Items anzureichern. Items sind als gleichwertige Inhalte zu behandeln; Prozessschritte, FAQs oder Galerien brauchen eigene passende Sections. Eine bestehende FeatureGrid-Section darf nicht dupliziert werden, nur um `columns`, `tone` oder `spacing` zu aendern.
`ImageText` soll fuer Bild-Text-Abschnitte wie Ueber-uns, Vertrauen, Firmenvorstellung, Philosophie oder Regionalitaet wiederverwendet werden. Agenten duerfen daraus keine Galerie, Timeline, Statistik-, Testimonial- oder Rich-Text-Section machen und keine Bilder, Alt-Texte oder Unternehmensangaben erfinden. Eine bestehende ImageText-Section darf nicht dupliziert werden, nur um `imagePosition`, `tone` oder `spacing` zu aendern.

## Technische SEO-Regeln fuer Agenten

Agenten duerfen zentrale SEO-Werte nicht verstreut hart codieren. Site-URL, Default-Title, Title-Template, Default-Description, Theme-Color und Default-OG-Bild werden in `src/config/site.ts` gepflegt und ueber `src/schemas/site-config.ts` validiert.

Sitemap, robots.txt, Manifest, Canonicals, Open Graph, Twitter/X Card und JSON-LD muessen nach Aenderungen mit `npm run build` und `npm run check:release` geprueft werden. Rechtsseiten mit `noindex` duerfen nicht in die Sitemap aufgenommen werden, solange keine Rechtsfreigabe dokumentiert ist.

Strukturierte Daten duerfen keine Oeffnungszeiten, Bewertungen, Geo-Koordinaten, Social Profiles, Preise, Gruendungsdaten, Mitarbeiterzahlen oder Zertifizierungen erfinden. Neue spezifische Schemas wie FAQ, JobPosting, Review, Service oder Breadcrumb brauchen belegte Inhalte und eine dokumentierte Begruendung.
## Aktualisierung 043: zentrale Konfigurationsgrenzen

Agenten muessen zwischen drei Quellen unterscheiden:

- `src/config/blueprint-metadata.ts`: interne Blueprint-Erkennung, nicht kundenseitig editierbar.
- `project-input.json`: einmalige oder wiederholbare Initialisierungseingabe, vor Schreiboperationen strikt zu validieren.
- `src/config/site.ts`: laufende oeffentliche Website-Konfiguration nach erfolgreicher Initialisierung.

Agenten duerfen keine Notdienst-, LocalBusiness-, Adress- oder Telefonprioritaet annehmen. Diese Angaben sind nur zulaessig, wenn sie explizit in der Site-Config oder in geprueften Eingabedaten stehen.
