# Iteration 032 - Technische SEO- und Release-Basis

## 1. Ziel

Die Website wurde technisch fuer Suchmaschinen-Crawling, Canonicals, Sitemap, robots.txt, Social Sharing, Browser-Icons, strukturierte Daten und eine verstaendliche Fehlerseite vorbereitet. Es wurden keine neuen fachlichen Inhaltsbereiche umgesetzt.

## 2. Ausgangslage

Vor dieser Iteration existierten 20 statische Inhaltsseiten ohne zentrale Social-Metadaten, ohne Sitemap, ohne robots.txt, ohne Web-App-Manifest, ohne strukturierte Daten und ohne 404-Seite. Canonicals wurden bereits im Layout aus `siteConfig.site.url` abgeleitet, aber die Astro-Konfiguration enthielt noch keine `site`-URL.

## 3. Site-URL

Die zentrale Site-URL ist `https://www.baumpflege-busse.de` in `src/config/site.ts`. `astro.config.mjs` importiert dieselbe Konfiguration und setzt `site` daraus. Die Domain bleibt vor Livegang organisatorisch zu bestaetigen, ist aber als dokumentierte Quell- und Zielwebsite bereits im Projekt vorhanden.

## 4. Canonical-Strategie

Canonicals werden zentral in `src/layouts/Layout.astro` erzeugt. Basis ist `siteConfig.site.url`; Pfad ist `canonicalPath` oder `Astro.url.pathname` ohne Query-String und ohne Hash. Impressum und Datenschutz behalten trotz noindex korrekte Canonicals.

## 5. Zentrale SEO-Konfiguration

`src/config/site.ts` enthaelt jetzt ein schlankes `seo`-Objekt mit `defaultTitle`, `titleTemplate`, `defaultDescription`, `defaultOgImage`, `themeColor`, `robotsDefault` und `ogLocale`. `src/schemas/site-config.ts` validiert Pfade, Hex-Farbe, Locale und Title-Template.

## 6. Layout-Metadaten

Das Layout rendert Charset, Viewport, Title, Description, Canonical, Robots, Theme-Color, Favicon-Links, Manifest-Link, Open Graph, Twitter/X Card und JSON-LD. Die bestehende `noindex`-Prop bleibt kompatibel; zusaetzlich kann `robots` explizit gesetzt werden.

## 7. Open Graph

Alle Layout-Seiten erhalten `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image` und `og:locale`. Es wird kein Twitter-/Social-Account erfunden.

## 8. Social-Preview-Bild

`public/images/seo/og-default.png` wurde lokal als 1200x630-PNG erzeugt. Es nutzt Unternehmensname, sachliche Unterzeile, bestehende Farben und ein abstraktes Baum-/Landschaftsmotiv. Es ist ein vorlaeufiges Asset und soll vor Veroeffentlichung durch ein finales Social-Preview-Bild ersetzt werden.

## 9. Strukturierte Daten

Das Layout rendert ein globales `LocalBusiness`-JSON-LD mit bestaetigten zentralen Daten: Name, Legal Name, URL, Logo/Icon, Bild, Telefon, E-Mail, Adresse, `areaServed` auf Basis der dokumentierten regionalen Einordnung und Description. Nicht ergaenzt wurden Oeffnungszeiten, Preise, Geo-Koordinaten, Bewertungen, Social Profiles, Gruendungsdaten, Mitarbeiterzahlen oder Zertifikate als Awards.

## 10. Sitemap

`src/pages/sitemap.xml.ts` erzeugt eine statische Sitemap aus festen indexierbaren Hauptrouten und `src/content/services.ts`. Enthalten sind 18 URLs: Startseite, Leistungsuebersicht, elf Leistungsdetailseiten, Ueber uns, Maschinenpark, Partner, Karriere und Kontakt.

## 11. robots.txt

`src/pages/robots.txt.ts` erzeugt `robots.txt` mit `User-agent: *`, `Allow: /` und absolutem Sitemap-Verweis auf `https://www.baumpflege-busse.de/sitemap.xml`. Keine globale Sperrung und keine lokalen URLs.

## 12. Favicons

Vorhandene `public/favicon.ico` bleibt erhalten. `public/favicon.svg` wurde als lokales vereinfachtes Baum-/Initialmotiv aktualisiert. Zusaetzlich wurden `public/apple-touch-icon.png`, `public/icon-192.png` und `public/icon-512.png` lokal erzeugt.

## 13. Manifest

`src/pages/site.webmanifest.ts` erzeugt ein schlankes Manifest mit Name, Short Name, Start-URL, `display: browser`, Hintergrundfarbe, Theme-Color und Icons. Es wird keine PWA, kein Service Worker und keine Offline-Funktion vorgetaeuscht.

## 14. 404-Seite

`src/pages/404.astro` ist umgesetzt. Die Seite nutzt Layout, Header, Footer, Hero, lokale Illustration, genau ein h1, noindex/follow, CTA zur Startseite, Leistungsuebersicht, Kontakt und Ueber-uns-Seite. Es gibt keine Weiterleitung und keine technischen Fehlerdetails.

## 15. Robots-Metadaten

Indexierbare Seiten erhalten `index, follow`. Impressum und Datenschutz bleiben ueber bestehende `noindex={true}` als `noindex, nofollow` markiert. 404 nutzt explizit `noindex, follow`.

## 16. Locale

`html lang` wird aus `siteConfig.site.locale` auf `de` abgeleitet. Open Graph nutzt `de_DE`. Es gibt keine hreflang-Tags, weil keine Mehrsprachigkeit existiert.

## 17. URL-Strategie

Alle Zielrouten bleiben kleingeschrieben, ohne Umlaute, ohne Leerzeichen und ohne WordPress-Strukturreste. Canonicals folgen den gebauten Routen und der zentralen Domain. Sichtbare deutsche Begriffe wie `Ueber uns` bleiben getrennt von URL-Slugs wie `/ueber-uns`.

## 18. Metadatenpruefung

Die gebauten HTML-Dateien wurden auf genau ein h1, Title, Description, Canonical, Robots, OG, Twitter/X Card, absolute OG-Bild-URL, JSON-LD, keine localhost-/Example-Domain und keine `undefined`-/`null`-Strings geprueft. Ergebnis: ok.

## 19. Performance und Assets

Es wurden keine externen Fonts, externen Bilder, Analytics, Tag Manager oder Client-Skripte eingefuehrt. OG-Bild und Icons sind kleine lokale PNG/SVG-Dateien. Es gibt keine Base64-Megadateien im HTML.

## 20. Release-Checker

`scripts/check-placeholders.mjs` prueft jetzt neben Blueprint-Platzhaltern auch zentrale technische SEO-Basisdateien und Layout-Metadaten. Aktuell erzeugt diese Erweiterung keine zusaetzlichen Blocker; Release bleibt nur wegen Impressum und Datenschutz blockiert.

## 21. Technische Pruefungen

`npm run check` und `npm run build` waren erfolgreich. `npm run check:placeholders` meldet nur bekannte Rechtsseiten-Fundstellen. `npm run check:release` scheitert erwartungsgemaess ausschliesslich wegen Impressum und Datenschutz.

## 22. Manuelle HTML-Pruefungen

Geprueft wurden alle 21 HTML-Dateien unter `dist`, inklusive Startseite, Leistungsuebersicht, einer Leistungsdetailseite, Ueber uns, Maschinenpark, Partner, Karriere, Kontakt, Impressum, Datenschutz und 404.

## 23. Sitemap-Pruefung

`dist/sitemap.xml` enthaelt 18 URLs. 404, Impressum und Datenschutz sind nicht enthalten. Die Sturmschaden-Zielroute ist als `/leistungen/sturmschadenservice` enthalten; die alte fehlerhafte Route wird nicht erzeugt.

## 24. robots-Pruefung

`dist/robots.txt` erlaubt Crawling allgemein und verweist korrekt auf die absolute Sitemap-URL. Es enthaelt keine lokalen oder Beispiel-Domains.

## 25. Strukturierte-Daten-Pruefung

Alle JSON-LD-Bloecke wurden aus den gebauten HTML-Dateien extrahiert und syntaktisch mit JSON-Parsing geprueft. Ergebnis: gueltig.

## 26. Pruefbeduerftige Angaben

Pruefbeduerftig bleiben finale Domainfreigabe, echte Logos/Fotos, finales OG-Bild, Rechtsfreigabe, LocalBusiness-Details, Einsatzgebiet, Notdienst, Maschinen, Partner, Qualifikationen, Karriereinhalte und Formularversand.

## 27. Annahmen

Die dokumentierte Domain `https://www.baumpflege-busse.de` wird als vorhandener zentraler Projektwert verwendet. Der generische Schema-Typ `LocalBusiness` ist ausreichend neutral, weil keine spezifischere Kategorie sicher belegt wurde.

## 28. Bewusst nicht umgesetzte SEO-Features

Nicht umgesetzt wurden Redirects alter URLs, Breadcrumbs, FAQ-Schema, JobPosting-Schema, Service-Schema pro Leistung, Review-/Rating-Schema, Geo-Koordinaten, Oeffnungszeiten, Social Profiles, Analytics, Cookie-Banner, PWA, Service Worker und Bildpipeline.

## 29. Grenzen

Dieser Pass ist technisch. Er ersetzt keine Rechtsfreigabe, keine finale Contentfreigabe, keine echte Bildfreigabe und keine visuelle Browserabnahme.

## 30. Genau eine naechste Implementierungsaufgabe

Die vollständige Website einem visuellen Responsive-, Accessibility- und Polish-Pass im Browser unterziehen und dabei Abstände, Typografie, Bilder, Hover-/Fokuszustände und Seitenrhythmus final abstimmen.