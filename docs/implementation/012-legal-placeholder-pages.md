# 012: Rechtliche Platzhalterseiten

## Ziel

Dieser Schritt erstellt sichere Blueprint-Platzhalterseiten fuer `/impressum` und `/datenschutz`. Die Footer-Links fuehren damit auf gueltige interne Routen, ohne rechtliche Vollstaendigkeit oder produktive Nutzbarkeit zu behaupten.

## Ausgangslage

Der Footer enthielt bereits strukturelle Links zu `/impressum` und `/datenschutz`. Die Zielseiten existierten noch nicht. Das Layout unterstuetzte Titel und Description, aber noch keine gezielte `noindex`-Ausgabe fuer unfertige Seiten.

## Betroffene Dateien

- `src/pages/impressum.astro`
- `src/pages/datenschutz.astro`
- `src/layouts/Layout.astro`
- `AGENTS.md`
- `docs/00-project-overview.md`
- `docs/05-content-model.md`
- `docs/implementation/012-legal-placeholder-pages.md`

## Rechtliche Abgrenzung

Die Seiten sind technische Platzhalter. Sie enthalten keine echten Rechtstexte, keine Unternehmensdaten, keine Angaben zu konkreten Diensten und keine Aussage zur Rechtskonformitaet. Die sichtbaren Listen sind Austauschpunkte und keine vollstaendigen Rechtschecklisten.

## Seitenstruktur

Beide Seiten nutzen das bestehende `Layout.astro`, enthalten ein echtes `<main>` und eine `Section` mit genau einer sichtbaren `h1` ueber `Heading`. Die Inhaltsreihenfolge ist Hinweis, kurze Einordnung, nicht abschliessende Austauschpunkte und Ruecklink zur Startseite.

## Sichtbare Blueprint-Hinweise

Beide Seiten zeigen einen klaren Hinweisblock mit Text, dass es sich um einen technischen Blueprint-Platzhalter handelt und noch keine veroeffentlichungsfertigen Rechtstexte vorhanden sind. Der Hinweis ist nicht nur farblich markiert, sondern als normaler Text verstaendlich.

## Noindex-Strategie

`Layout.astro` wurde um die optionale Prop `noindex?: boolean` erweitert. Standard ist `false`. Bei `noindex={true}` rendert das Layout `<meta name="robots" content="noindex, nofollow" />`.

Die Platzhalterseiten setzen `noindex={true}`. `noindex` ist fuer unfertige oder nicht oeffentlich auffindbare Seiten gedacht und ersetzt keinen Zugriffsschutz. Die Prop darf bei fertigen Rechtsseiten erst nach dokumentierter Pruefung und Freigabe entfernt oder deaktiviert werden.

## Impressumsplatzhalter

`src/pages/impressum.astro` beschreibt, dass projektspezifische Angaben wie verantwortliche Stelle, ladungsfaehige Anschrift, Kontaktangaben sowie moegliche Register-, Steuer-, Aufsichts- oder Berufsangaben geprueft werden muessen. Es werden keine konkreten Angaben erfunden.

## Datenschutzplatzhalter

`src/pages/datenschutz.astro` beschreibt, dass die Datenschutzerklaerung vom konkreten technischen und organisatorischen Projektstand abhaengt. Genannt werden nur spaeter zu pruefende Bereiche wie Kontaktaufnahme, Hosting, Formulare, Speichertechniken oder externe Dienste, ohne konkrete Dienste oder Rechtsgrundlagen zu behaupten.

## Verwendete Komponenten

Verwendet werden `Layout`, `Section`, `Heading` und `ButtonLink`. Es wurden keine neuen UI-Komponenten, keine LegalPage-Abstraktion und keine Content Collections eingefuehrt.

## Styling-Entscheidung

Die Seiten nutzen kleine lokale Styles in den jeweiligen `.astro`-Dateien. Die Duplizierung ist bewusst akzeptiert, weil noch kein produktiver zweiter Bedarf fuer eine gemeinsame Rechtsseiten-Komponente oder CSS-Datei besteht.

## Integration in den bestehenden Seitenrahmen

Beide Seiten laufen durch das zentrale Layout und erhalten dadurch Header und Footer. Der Footer musste nicht geaendert werden, weil seine Platzhalterlinks bereits auf die neuen Routen zeigen.

## Barrierefreiheit

Die Seiten verwenden semantisches `<main>`, native Listen, verstaendliche Linktexte und sichtbare Fokusindikatoren aus der globalen Baseline. Es werden keine unnoetigen ARIA-Attribute gesetzt und keine leeren Inhalte gerendert.

## Agentenfaehigkeit

Beide Seiten sind ausdruecklich unfertige Blueprint-Platzhalter. Ein spaeterer Agent darf keine rechtlichen oder personenbezogenen Angaben erfinden. Rechtliche Inhalte muessen aus geprueften projektspezifischen Angaben stammen. Platzhalterhinweise und `noindex` duerfen erst nach vollstaendigen, freigegebenen Inhalten entfernt werden.

## Validierung

- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.
- Die erzeugten HTML-Dateien fuer `/impressum`, `/datenschutz` und `/` wurden auf Struktur, Titel, Description, `noindex`, Footer-Links, fehlende `undefined`-Strings und unveraenderte Startseiten-IDs geprueft.

## Voraussetzungen vor Veroeffentlichung

Vor einer Veroeffentlichung eines Kundenprojekts muessen echte Rechtstexte erstellt, projektspezifisch geprueft, menschlich freigegeben und die `noindex`-Markierung bewusst entfernt oder deaktiviert werden.

## Offene Punkte

- Es gibt weiterhin keine echten Rechtsseiteninhalte.
- Es gibt kein strukturiertes Seitenmetadaten-Modell.
- Es gibt keine automatische Erkennung verbliebener Blueprint-Platzhalter.

## Naechster Schritt

Als naechster Schritt sollte eine automatisierte Erkennung verbliebener Blueprint-Platzhalter konzipiert werden. Dadurch koennen unfertige Platzhalter vor einer Kundenversion oder Veroeffentlichung systematisch gefunden werden.