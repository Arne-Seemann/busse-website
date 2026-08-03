# Iteration 031 - Navigation-, Content- und Konsistenz-Pass

## 1. Ziel

Die bestehende Website wurde ohne neue Inhaltsseiten in Navigation, CTA-Sprache, interner Verlinkung, Footer-Struktur, Metadaten und Seitenrhythmus aufeinander abgestimmt.

## 2. Ausgangslage

Vor dem Pass existierten 20 statisch gebaute Seiten: Startseite, Leistungsuebersicht, elf Leistungsdetailseiten, Ueber uns, Maschinenpark, Partner, Karriere, Kontakt, Impressum und Datenschutz. Die Hauptnavigation enthielt zusaetzlich zur Logo-Startseite den sichtbaren Link `Startseite` und `Kontakt` parallel zum Header-CTA.

## 3. Gepruefte Routen

Geprueft wurden `/`, `/leistungen`, alle elf `/leistungen/*`-Detailseiten, `/ueber-uns`, `/maschinenpark`, `/partner`, `/karriere`, `/kontakt`, `/impressum` und `/datenschutz`.

## 4. Navigationsentscheidung

Die flache Navigation bleibt ohne Dropdown. Das Logo fuehrt auf `/`. Die sichtbare Hauptnavigation enthaelt `Leistungen`, `Ueber uns`, `Maschinenpark`, `Partner` und `Karriere`. Kontakt ist als hervorgehobener Header-CTA `Projekt anfragen` umgesetzt.

## 5. Mobile Navigation

Die bestehende responsive Header-Struktur mit flex-wrap bleibt erhalten. Durch Wegfall von `Startseite` und dem doppelten Kontaktlink ist die Navigation robuster bei 375 px, 768 px, 1024 px und 1440 px.

## 6. Aktiver Zustand

Normale Hauptlinks nutzen weiterhin `aria-current="page"` bei exakter Route und `data-active-area="true"` fuer Bereichsmarkierung, etwa auf Leistungsdetailseiten. Der Kontakt-CTA erhaelt auf `/kontakt` optional `aria-current="page"` ueber `ButtonLink` und eine sichtbare Outline.

## 7. Footer-Struktur

Der Footer bleibt dreispaltig: Unternehmensblock, wichtige Inhaltsseiten, Kontaktblock. Rechtliche Links bleiben im unteren Footerbereich. Kontaktseite, Telefon, E-Mail und Adresse stammen aus der bestehenden Konfiguration beziehungsweise Footer-Struktur.

## 8. CTA-Vokabular

Haupt-CTA fuer Projektanfragen ist `Projekt anfragen`. Weitere zugelassene Zieltexte sind `Leistungen ansehen`, `Uebersicht ansehen`, `Unternehmen kennenlernen`, `Karriere entdecken`, `Jetzt anrufen` und `E-Mail schreiben`. Irrefuehrende Versprechen wie feste Antwortzeiten oder kostenlose Leistungen wurden nicht eingefuehrt.

## 9. Interne Verlinkung

Die Startseite verlinkt jetzt kompakt auf Maschinenpark, Partner und Karriere. Leistungsuebersicht und Detailseiten behalten ihre bestehenden Service-Links. Kontaktlinks fuehren projektweit auf `/kontakt` oder direkte `tel:`-/`mailto:`-Links. Eine dateibasierte Linkpruefung ueber `dist` fand keine toten internen Seitenlinks.

## 10. Startseitenanpassungen

Die Startseite erhielt einen kompakten FeatureGrid-Abschnitt `Weitere Einblicke` mit Links zu `/maschinenpark`, `/partner` und `/karriere`. Es wurden keine vollstaendigen Unterseiteninhalte dupliziert.

## 11. Hero-Konsistenz

Die Hero-CTAs wurden behutsam vereinheitlicht. Projektanfragen laufen ueber `/kontakt`, Leistungslinks ueber `/leistungen`; auf `/leistungen` fuehrt der zweite Hero-Link als `Uebersicht ansehen` zum eigenen Uebersichtsanker.

## 12. Seitenrhythmus

Der bestehende Rhythmus aus Hero, Einfuehrung, Kerninhalt, Vertrauens-/Vertiefungsbereich und Kontaktabschluss bleibt erhalten. Keine Seite erhielt eine breite Neugestaltung.

## 13. Sprachliche Konsistenz

CTA-Texte und Navigationsbezeichnungen wurden angeglichen. Die Tonalitaet bleibt sachlich, bodenstaendig und ohne neue Superlative.

## 14. Ueberschriften

Die HTML-Pruefung bestaetigt genau ein `h1` je gebauter Seite. Die vorhandenen h2-/h3-Strukturen bleiben logisch.

## 15. Komponentenaenderungen

`ButtonLink` wurde minimal um die optionale Prop `ariaCurrent?: "page"` erweitert. Weitere Komponentenrefactorings wurden bewusst nicht vorgenommen.

## 16. Designsystemaenderungen

Es wurden keine neuen Tokens, Farben, Typografiewerte oder globale Designregeln eingefuehrt. Der aktive Header-CTA nutzt vorhandene Fokusfarbe per lokaler Header-Regel.

## 17. Kontaktformularstatus

Das Formular auf `/kontakt` bleibt bewusst deaktiviert. Direkte Kontaktalternativen sind sichtbar. Es wurde kein Backend, Drittanbieter und kein Mailto-Formular-Hack eingefuehrt.

## 18. Rechtsseitenstatus

`/impressum` und `/datenschutz` bleiben technische, noindex-belegte Rechtsseiten und weiterhin release-blockierend. Es wurden keine Rechtstexte freigegeben oder erfunden.

## 19. Metadatenpruefung

Die HTML-Pruefung ueber `dist` bestaetigte vorhandene Title und Descriptions ohne Duplikate. Die Startseite und Leistungsuebersicht wurden in den Seitentiteln leicht bereinigt, damit der Layout-Suffix die Marke konsistent ergaenzt.

## 20. Responsive

Statisch geprueft wurden flexible Header-/Footer-Strukturen, Media Queries, Formularlayout, Button-Wraps und feste Breiten-/Hoehenrisiken. Es wurden keine problematischen festen Pixelbreiten, festen Kartenhoehen oder `white-space: nowrap`-Risiken gefunden. Eine visuelle Browser-Viewport-Pruefung war in dieser Sitzung nicht moeglich, weil kein Browser-REPL-Tool verfuegbar war.

## 21. Accessibility

Geprueft wurden Skip-Link-/Main-Erhalt ueber Layout, genau ein `h1`, leere Links, leere Alt-Attribute, aktive Navigation, Logo-Link mit verstaendlichem Namen, native Formularlabels und semantische Listen. Die dateibasierte HTML-Pruefung war unauffaellig.

## 22. Technische Pruefungen

`npm run check` und `npm run build` wurden erfolgreich ausgefuehrt. Nach Dokumentationsabschluss sind `check:placeholders` und `check:release` erneut auszufuehren; erwarteter Release-Blocker bleiben Impressum und Datenschutz.

## 23. Manuelle HTML-Pruefungen

Dateibasiert geprueft wurden alle HTML-Dateien unter `dist`: H1-Anzahl, Title, Description, leere `href`/`alt`, `undefined`/`null`, Demo-/Lorem-Texte, externe Fonts/Bilder, unerwartete Client-Skripte und interne Seitenlinks. Ergebnis: ok.

## 24. Bewusst Nicht Vorgenommene Änderungen

Kein Dropdown, keine Breadcrumbs, keine 404-Seite, keine Sitemap, kein robots.txt, keine Open-Graph-Erweiterung, keine JSON-LD-Ergaenzung, kein Formular-Backend und keine neuen Inhaltsseiten.

## 25. Pruefbeduerftige Inhalte

Weiter pruefbeduerftig bleiben Rechtstexte, echte Bilder, Maschinenmodelle und technische Angaben, Stellenstatus, Bewerbungsweg, Partnerbeziehung, RAL-GZ-Angaben, Qualifikationen, Notdienst, Einsatzgebiet, Formularversand und Datenschutzfreigabe.

## 26. Annahmen

Die Logo-Wortmarke als Startseitenlink ist ausreichend verstaendlich, da sie per `aria-label` als Startseitenlink benannt ist. Kontakt ist als CTA gleichwertig erreichbar und muss nicht zusaetzlich als normaler Hauptlink erscheinen.

## 27. Grenzen

Der Pass war ein Konsistenz- und Verlinkungspass. Technische SEO-Basis, strukturierte Daten, Open Graph, Sitemap, robots.txt, Favicons und 404-Seite bleiben bewusst fuer die naechste Iteration offen.

## 28. Genau Eine Naechste Implementierungsaufgabe

Die Website einem vollstaendigen technischen SEO- und Release-Basis-Pass unterziehen und dabei strukturierte Daten, Open Graph, Sitemap, robots.txt, Favicons und eine 404-Seite umsetzen.