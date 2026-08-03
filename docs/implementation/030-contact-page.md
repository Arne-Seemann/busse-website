# 030 - Kontakt-Seite

## 1. Ziel

Diese Iteration setzt die statische Unterseite `/kontakt` fuer Baumpflege Busse GmbH um. Die Seite buendelt vorhandene Kontaktdaten, ordnet Einsatzgebiet und Anfragehinweise sachlich ein und stellt eine vorbereitete Formularoberflaeche bereit.

## 2. Ausgangslage

Vorher waren `/`, `/leistungen`, elf Leistungsdetailseiten, `/ueber-uns`, `/maschinenpark`, `/partner`, `/karriere`, `/impressum` und `/datenschutz` vorhanden. Kontakt-CTAs zeigten teils noch auf den Startseitenanker `/#kontakt` oder `#kontakt`.

## 3. Inhaltsgrundlage

Verwendet wurden ausschliesslich `src/config/site.ts`, `docs/content-migration.md` und bereits dokumentierte Firmeninformationen. Es wurden keine Telefonnummern, E-Mail-Adressen, Oeffnungszeiten, Ansprechpartner oder Einsatzorte ergaenzt.

## 4. Seitenstruktur

Die Seite besteht aus Hero, direkten Kontaktmoeglichkeiten, Unternehmensdaten, Erreichbarkeitshinweis, Anfragehinweisen, vorbereitetem Kontaktformular, Einsatzgebiet, Leistungsbezug und direktem Kontaktabschluss.

## 5. Hero

Der Hero nutzt Eyebrow `Kontakt`, genau ein `h1` mit `Ihr Projekt beginnt mit einem Gespraech`, CTA zum Formularbereich und CTA zu `/leistungen` sowie ein lokales Hero-Platzhalterbild.

## 6. Direkte Kontaktmoeglichkeiten

Telefon, E-Mail und Anschrift werden klar sichtbar dargestellt. Telefon und E-Mail sind anklickbar. Die Daten stammen aus `siteConfig`.

## 7. Zentrale Kontaktdaten

Genutzt werden `siteConfig.business.legalName`, `siteConfig.business.representative`, `siteConfig.contact.phone`, `siteConfig.contact.phoneDisplay`, `siteConfig.contact.email` und `siteConfig.address`.

## 8. Anfragehinweise

Die Seite nennt hilfreiche Angaben: Art der Arbeit, Ort beziehungsweise Einsatzadresse, Anzahl oder Art der Baeume beziehungsweise Flaechen, Zugaenglichkeit, Fotos falls moeglich und gewuenschter Zeitraum. Diese Angaben werden nicht als technische Pflichtfelder behauptet.

## 9. Formularfelder

`ContactForm` rendert Name, E-Mail, optionale Telefonnummer, Ort oder Einsatzort, Anliegen beziehungsweise Leistungsbereich, Nachricht, optionale bevorzugte Kontaktart und Datenschutz-Checkbox.

## 10. Formularzustand und technische Grenzen

Es gibt keinen bestaetigten Backend-Endpunkt und keinen dokumentierten Drittanbieter. Deshalb hat das Formular keinen `action`-Endpunkt und der Absende-Button ist bewusst deaktiviert. Telefon und E-Mail bleiben als funktionierende Alternativen sichtbar.

## 11. Datenschutz

Das Formular verlinkt auf `/datenschutz` und weist darauf hin, dass Datenschutzseite, Formulierung und technische Verarbeitung vor produktiver Nutzung rechtlich freigegeben werden muessen. Die Checkbox ist nicht vorausgewaehlt.

## 12. Leistungsauswahl

Die Auswahl im Formular wird aus `src/content/services.ts` erzeugt. Ergaenzt sind nur die neutralen Optionen `Allgemeine Anfrage` und `Sonstiges`.

## 13. Einsatzgebiet

Dokumentiert sind Standort Porta Westfalica und Einsatz in und um den Kreis Minden-Luebbecke. Es wurden keine Kilometerzahl, keine Ortsliste und keine bundesweite Taetigkeit ergaenzt.

## 14. Erreichbarkeit

Da keine Geschaeftszeiten dokumentiert sind, werden keine Oeffnungszeiten genannt. Die Seite formuliert vorsichtig, dass waehrend laufender Einsaetze nicht immer direkte telefonische Erreichbarkeit bestehen kann und keine Rueckmeldefrist versprochen wird.

## 15. Komponenten

Neu angelegt wurde `src/components/forms/ContactForm.astro`. Weitere Darstellung nutzt vorhandene Komponenten: `Hero`, `ImageText`, `FeatureGrid`, `Section`, `Heading`, `Card` und `ButtonLink`.

## 16. Assets

Angelegt wurden lokale SVG-Platzhalter unter `public/images/contact/`:

- `kontakt-hero-placeholder.svg`
- `kontakt-beratung-placeholder.svg`

Die Platzhalter laden keine externen Ressourcen, zeigen keine realen Personen und enthalten keine Markenlogos.

## 17. Navigation

`src/config/site.ts` verweist fuer `Kontakt` und `defaultCta` nun auf `/kontakt`. Es wurde kein Dropdown eingefuehrt.

## 18. Projektweite Kontaktlinks

Startseite und Leistungsuebersicht wurden von `#kontakt` auf `/kontakt` umgestellt. Bestehende Unterseiten-CTAs zu `/kontakt` bleiben bestehen. Der interne Formularanker `#kontaktformular` existiert nur auf der Kontaktseite.

## 19. Metadaten

`/kontakt` nutzt individuellen Title `Kontakt`, eine sachliche Description und den Canonical-Link aus der bestehenden Layout-Logik. Es gibt keine Keyword-Meta-Tags.

## 20. Structured-Data-Status

Im bestehenden Layout wurde keine JSON-LD-Struktur fuer Organization oder LocalBusiness gefunden. Es wurde bewusst keine isolierte zweite Struktur nur auf der Kontaktseite eingefuehrt; dies bleibt Aufgabe des spaeteren SEO-Passes.

## 21. Responsive

Geprueft wurden 375 px, 768 px, 1024 px und 1440 px per Headless-Chrome-Auswertung der gebauten Seite. Ergebnis: kein horizontaler Ueberlauf, genau ein `h1`, 2 lokale Bilder, 7 Navigationslinks, 10 Formularfelder, Header-Link und Footer vorhanden, keine Formularfelder, Karten oder CTA-Flaechen ausserhalb des Viewports. Radio- und Checkbox-Controls sind ueber groessere Label-Flaechen bedienbar.

## 22. Accessibility

Das Formular nutzt sichtbare Labels, eindeutige `name`-Attribute, passende Typen, Autocomplete-Werte, Hilfetexte ueber `aria-describedby`, Fieldsets, Legends und eine nicht vorausgewaehlte Checkbox. Es gibt genau ein `h1` und logische Ueberschriften.

## 23. Technische Pruefungen

Ausgefuehrt:

- `npm run check`: erfolgreich, keine Errors, Warnings oder Hints.
- `npm run build`: erfolgreich, 20 Seiten gebaut, inklusive `/kontakt/`.
- `npm run check:placeholders`: erfolgreich, nur die bekannten Rechtsseiten-Platzhalter in Impressum und Datenschutz.
- `npm run check:release`: erwartungsgemaess blockiert, ausschliesslich wegen der bekannten Rechtsseiten-Platzhalter.

## 24. Manuelle HTML-Pruefung

`dist/kontakt/index.html` wurde geprueft auf genau ein `h1`, Ueberschriftenhierarchie, zentrale Kontaktdaten, gueltige `tel:`- und `mailto:`-Links, keine erfundenen Oeffnungszeiten, keine erfundenen Einsatzorte, keine erfundene Formularuebermittlung, Labels, Autocomplete, Datenschutzlink, nicht vorausgewaehlte Checkbox, leere `action`-, `href`- oder `alt`-Attribute, `undefined`/`null`, Demo-Inhalte, Lorem ipsum, externe Bilder, externe Fonts, Client-Skripte, Links zu `/leistungen` und `/datenschutz`, Metadaten, Header-Link, aktiven Zustand und Footer-Link. Projektweit wurden 20 HTML-Dateien auf alte Kontaktanker und gueltige `/kontakt`-Links geprueft. Ergebnis: keine Auffaelligkeiten.

## 25. Pruefbeduerftige Angaben

Pruefpflichtig bleiben finale Kontaktdaten, konkrete Geschaefts- und Erreichbarkeitszeiten, exakte Einsatzgebietsgrenzen, finaler Formular-Empfaenger, technische Formularuebermittlung, Datenschutzfreigabe und echte Bilder.

## 26. Annahmen

- `siteConfig` ist die zentrale Quelle fuer oeffentliche Kontaktdaten.
- Die allgemeine Formulierung zur telefonischen Erreichbarkeit ist vertretbar, weil keine festen Zeiten dokumentiert sind.
- `/datenschutz` bleibt verlinkt, aber rechtlich noch nicht freigegeben.

## 27. Grenzen

Nicht umgesetzt wurden Formular-Backend, Drittanbieter-Formulardienst, Datei-Upload, Captcha, Karte, externe Maps, Oeffnungszeiten, feste Einsatzgebietsgrenzen, Rueckmeldefrist, kostenlose Besichtigung, neue Dependencies, CMS, Page Builder, Dropdown-Navigation oder Rechtsfreigabe.

## 28. Naechste Implementierungsaufgabe

Die vollstaendige Website einem Navigation-, Content- und Konsistenz-Pass unterziehen und Startseite, Header, Footer sowie interne Verlinkungen final abstimmen.
