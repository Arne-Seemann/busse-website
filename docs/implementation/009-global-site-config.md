# 009: Globale Website-Konfiguration

## Ziel

Dieser Schritt modelliert eine zentrale, strikt typisierte und laufzeitvalidierte globale Website-Konfiguration fuer das Blueprint.

## Ausgangslage

Globale Angaben wie Seitentitel, Beschreibung, Tagline, CTA-Ziel und E-Mail-Link waren direkt im Layout beziehungsweise in `src/pages/index.astro` hinterlegt. Es gab noch keine Dateien unter `src/config/` und keine konkrete Schema-Datei fuer globale Konfiguration. `tsconfig.json` definiert aktuell keine Pfad-Aliase.

Zod war indirekt ueber Astro im Dependency-Tree vorhanden, aber nicht als direkte Projektabhaengigkeit.

## Umgesetzte Struktur

Angelegt wurden:

- `src/schemas/site-config.ts` fuer Schema und abgeleiteten Typ.
- `src/config/site.ts` fuer die konkrete Blueprint-Konfiguration.

`src/config/site.ts` exportiert ausschliesslich die validierte `siteConfig`. Die unvalidierte Rohkonfiguration bleibt intern.

## Betroffene Dateien

- `package.json`
- `package-lock.json`
- `AGENTS.md`
- `src/schemas/site-config.ts`
- `src/config/site.ts`
- `src/layouts/Layout.astro`
- `src/pages/index.astro`
- `docs/01-architecture.md`
- `docs/05-content-model.md`
- `docs/implementation/009-global-site-config.md`

## Schema

Das Schema umfasst `site`, `business`, `contact`, optional `address`, `navigation` und `defaultCta`. Es bleibt bewusst klein und modelliert nur aktuell benoetigte globale Werte.

## Validierungsregeln

Validiert wird unter anderem:

- sichtbare Texte duerfen nach dem Trimmen nicht leer sein,
- E-Mail-Adressen muessen gueltig sein,
- Telefonnummern bleiben Strings und erlauben nur einfache Telefonnummernzeichen,
- Navigation darf nicht leer sein,
- Navigationseintraege benoetigen Label und Ziel,
- `defaultCta` benoetigt Label und Ziel,
- Locale muss plausibel sein, zum Beispiel `de-DE`,
- optionale Website-URL muss absolut und gueltig sein,
- Linkziele erlauben interne Pfade, Hash-Ziele, HTTP(S)-URLs, `mailto:` und `tel:`.

## Abgeleitete Typen

`SiteConfig` wird direkt aus dem Zod-Schema abgeleitet:

```ts
export type SiteConfig = z.infer<typeof siteConfigSchema>;
```

Es wurde kein manuell dupliziertes Interface angelegt.

## Blueprint-Konfiguration

Die konkrete Konfiguration nutzt neutrale Demo-Werte:

- `Website Blueprint`
- `Blueprint`
- `Eine flexible Website fuer professionelle lokale Dienstleistungen.`
- `de-DE`
- `kontakt@example.com`
- `+49 000 000000`
- Navigation zu `#leistungen` und `#kontakt`
- Standard-CTA `Anfrage stellen` mit Ziel `#kontakt`

`site.url` und `address` fehlen bewusst, weil keine sinnvollen neutralen oeffentlichen Werte vorhanden sind.

## Integration in Layout und Startseite

`Layout.astro` importiert `siteConfig` und nutzt daraus globale Fallbacks fuer Titel, Meta-Description und `html lang`.

`src/pages/index.astro` nutzt `siteConfig.business.tagline`, `siteConfig.defaultCta`, den Navigationseintrag fuer `#leistungen` und eine aus `siteConfig.contact.email` abgeleitete `mailto:`-URL.

## Titelstrategie

Ohne Seitentitel verwendet das Layout den globalen Website-Namen. Mit Seitentitel wird der Dokumenttitel als `Seitentitel | Website-Name` aufgebaut. Wenn der Seitentitel bereits exakt dem globalen Namen entspricht, wird der Name nicht doppelt ausgegeben.

Ohne `description` verwendet das Layout die globale Website-Beschreibung.

## Abgrenzung zwischen globalen und seitenbezogenen Inhalten

Globale Werte wie Website-Name, Locale, Kontakt, Navigation und Standard-CTA gehoeren in `siteConfig`. Seitenbezogene Inhalte wie Hauptueberschrift, Einleitung, Card-Texte, Prozessschritte und Abschnittsueberschriften bleiben aktuell in `src/pages/index.astro`.

Die gesamte Startseite wurde nicht in ein grosses Konfigurationsobjekt verschoben.

## Oeffentliche und geheime Daten

Die Konfiguration ist oeffentlich und darf keine Geheimnisse enthalten. API-Keys, Tokens, private Zugangsdaten, interne nicht oeffentliche E-Mail-Adressen und CMS-Zugangsdaten duerfen dort nicht gespeichert werden.

## Agentenfaehigkeit

Die globale Konfiguration besitzt ein explizites validiertes Schema. Ein spaeterer Agent kann nur gueltige Werte speichern, wenn er gegen dieses Schema arbeitet. Globale Angaben besitzen stabile semantische Pfade wie `site.name`, `contact.email` oder `defaultCta.href`.

Aenderungen an Unternehmensname, Kontaktinformationen und Standard-CTA muessen zentral erfolgen. Navigationseintraege sind strukturierte Daten. Schemaaenderungen gelten als potenziell brechende Architekturentscheidungen. Seitenbezogene Texte sollen nicht ohne Grund in die globale Konfiguration verschoben werden. Blueprint-Platzhalter muessen beim Ableiten eines Kundenprojekts ersetzt werden.

## Validierung

- `npm install zod` wurde ausgefuehrt.
- `npm run check` wurde ausgefuehrt.
- `npm run build` wurde ausgefuehrt.
- Der gebaute HTML-Output wurde auf `undefined`, genau eine `h1`, vorhandenes `<main>` und die IDs `leistungen` und `kontakt` geprueft.
- Die Startseite wurde darauf geprueft, dass kein hart codierter `mailto:kontakt@example.com`-Link mehr enthalten ist.

## Offene Punkte

- Seiteninhalte sind weiterhin statisch in `index.astro` hinterlegt.
- Es gibt noch keine Content Collections.
- Es gibt noch kein Seitenmetadaten-Modell fuer einzelne Seiten.
- Es gibt noch keinen Header, der die modellierte Navigation sichtbar nutzt.
- Es gibt noch keinen Footer, der Kontakt- und Unternehmensdaten sichtbar nutzt.

## Naechster Schritt

Als naechster Schritt sollte ein Header mit einfacher statischer Navigation auf Basis der neuen Konfiguration umgesetzt werden. Die Navigation ist jetzt strukturiert modelliert, aber noch nicht sichtbar nutzbar.
