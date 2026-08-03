# Blueprint Config Init Foundation

## Zweck

Diese Umsetzung generalisiert die Blueprint-Metadaten, die globale Site-Konfiguration, die Projektinitialisierung und die Platzhalterpruefung. Sie baut kein KI-CMS, kein optionales Modul-System und keine neue Content-Architektur.

## Vorherige Kopplungen

Gefunden und fuer diese Phase bewertet:

| Fundstelle | Aktuelle Annahme | Generalisierung |
| --- | --- | --- |
| `src/config/site.ts` | Baumpflege Busse, reale Kontaktwerte, Adresse, Domain, Notdienst und LocalBusiness-Daten stehen direkt in der Site-Config. | Werte bleiben als Demo-/Kundenreferenz explizit, aber Business-Profil, Header-Kontaktlink und Structured Data sind optional modelliert. |
| `src/schemas/site-config.ts` | Kontakttelefon und Business-Objekt waren universell erforderlich, SEO/Manifest teils unvollstaendig modelliert. | Kontakt braucht E-Mail oder Telefon; Business, Adresse, Structured Data, Header/Footer und Features sind optional/streng modelliert. |
| `src/layouts/Layout.astro` | Globales `LocalBusiness` mit festem `areaServed`. | JSON-LD wird nur gerendert, wenn `business.profile.structuredData.enabled` gesetzt ist. Typ, Logo und Gebiet kommen aus Config. |
| `src/components/layout/Header.astro` | Telefonlink mit Label `24h-Notdienst` war immer sichtbar. | Header-Kontaktlink ist optional und kann Telefon oder E-Mail nutzen; CTA und Navigation sind konfigurierbar. |
| `src/components/layout/Footer.astro` | Businessdaten, Kontakt und Legal-Links waren teilweise fest verdrahtet. | Footer-Labels und Legal-Links kommen aus Config; Kontakt und Adresse werden optional ausgegeben. |
| `src/pages/site.webmanifest.ts` | Manifest-Farben und Iconpfade waren fest. | Manifest-Daten kommen aus `siteConfig.seo.manifest`. |
| `scripts/init-project.mjs` | Blueprint-Paketname, Demo-Name, Demo-Mail und Demo-Telefon waren lokal dupliziert. | Script nutzt `src/config/blueprint-metadata.ts` fuer Marker, erwartete Dateien und erlaubte Schreibziele. |
| `src/schemas/project-initialization.ts` | Blocklisten waren lokal dupliziert und das Root-Objekt war nicht strikt. | Blocklisten kommen aus zentralen Blueprint-Metadaten; Root-, Project- und Site-Objekte sind strikt. |
| `scripts/check-placeholders.mjs` | Baumpflege-Domain, konkreter OG-Pfad und LocalBusiness-Annahme waren hart codiert. | Checker liest Marker aus Blueprint-Metadaten und technische Asset-Erwartungen aus `siteConfig`. |
| `package.json` | Placeholder-Checker konnte keine TS-Metadaten importieren. | Checker laeuft wie der Initialisierer mit `node --experimental-strip-types`. |
| `README.md` | README beschrieb primaer das Kundenprojekt Baumpflege Busse. | README beschreibt den Blueprint und markiert Kunden-/Demoinhalte als nicht generische Vorgaben. |

Projektweit sichtbar bleiben Baumpflege-spezifische Inhalte in Seiten, Services, Maschinen, Partnern, Karrieren, Bildern und Implementierungslogs. Diese Dateien sind Content- und optionale-Modul-Themen und wurden in dieser Phase bewusst nicht extrahiert.

## Neue Trennung

- Blueprint-Metadaten: `src/config/blueprint-metadata.ts`, intern fuer Marker, Paketnamen, erwartete Dateien und Init-Allowlist.
- Projektinitialisierung: `src/schemas/project-initialization.ts` und `scripts/init-project.mjs`, einmalige oder kontrolliert wiederholbare Eingabevalidierung und Schreiben.
- Site-Konfiguration: `src/config/site.ts` und `src/schemas/site-config.ts`, laufende oeffentliche Website-Konfiguration.
- Release-Checks: `scripts/check-placeholders.mjs`, lesend und ohne Schreiboperationen.
- Content: bestehende redaktionelle Seiten- und Inhaltsdateien, nicht Teil dieser Umsetzung.

## Site-Config-Struktur

Die Site-Config ist jetzt streng und umfasst:

- `site`: Name, optionaler Kurzname, Beschreibung, Locale und absolute URL.
- `seo`: Default-Titel, Title-Template, Default-Description, OG-Bild, Theme-Color, Robots-Default, OG-Locale und Manifest-Daten.
- `contact`: mindestens E-Mail oder Telefon; `phoneDisplay` nur zusammen mit `phone`.
- `address`: optionales Adressobjekt mit erforderlichem `country`, falls gesetzt.
- `business`: optionales Profil mit rechtlichem Namen, Tagline, Representative und optionaler Structured-Data-Konfiguration.
- `navigation` und `defaultCta`: strukturierte Links.
- `header`: optionale Sichtbarkeit von Navigation, CTA und Kontaktlink.
- `footer`: optionale Labels und Legal-Links.
- `features.motion`: konkretes Feature-Flag fuer die bereits vorhandene Motion-Mechanik.

Notdienst, Telefonprioritaet, physische Adresse und `LocalBusiness` sind keine universellen Defaults mehr.

## Init-Workflow

Der Initialisierer behaelt bei:

- Preview ohne Schreiboperation.
- expliziten Write-Modus.
- `--force` fuer bewusstes Ueberschreiben individualisierter Ziele.
- begrenzte Schreibziele `src/config/site.ts` und `package.json`.
- Pfadpruefung gegen Repository-Root und Symlink-Schutz.
- Rollback bei Schreibfehlern.
- Idempotenz bei identischem Zielzustand.
- nachgelagerte Checks nach Write, sofern nicht bewusst mit `--skip-validation` uebersprungen.

Verbessert wurden zentrale Marker, zentrale Allowlist, strengere Eingabevalidierung, Domain-Blockade bekannter Demo-/Blueprint-Domains und klarere Demo-Erkennung fuer den Ueberschreibschutz.

## Placeholder-Pruefung

Der Checker unterscheidet jetzt:

- `demo-content`: bekannte Demo- oder Branchenmarker aus Blueprint-Metadaten.
- `legal-placeholder`: rechtlich blockierende Platzhalter und `noindex` auf Rechtsseiten.
- `asset-placeholder`: generische Asset-Hinweise.
- `technical-seo`: fehlende technische SEO-/Asset-Dateien.

Der strenge Modus blockiert nur `error`-Treffer. Hinweise bleiben sichtbar, erzwingen aber keinen Fehler. Technische Asset-Pfade werden aus `siteConfig.seo.defaultOgImage` und `siteConfig.seo.manifest.icons` abgeleitet statt aus kundenspezifischen Pfaden.

## Sicherheitsgrenzen

- Keine Nutzereingabe kann Schreibziele bestimmen.
- Schreibziele kommen ausschliesslich aus `blueprintMetadata.allowedInitializationWriteTargets`.
- `assertSafeTargetPath` prueft Root-Bezug, Zielverzeichnis und Symlinks.
- `projectInitializationSchema` akzeptiert keine unbekannten Felder.
- Demo-/Blueprint-Marker fuer Namen, Domains, E-Mails, Telefonnummern und Paketnamen werden blockiert.
- Der Placeholder-Checker schreibt nichts.
- Ein Test-Hook fuer Rollback ist nur ueber `BLUEPRINT_INIT_TEST_FAIL_AFTER_FIRST_WRITE=1` aktiv.

## Rueckwaertskompatibilitaet

Die bestehende Baumpflege-Demo bleibt als Demo lauffaehig, weil ihre Annahmen nun explizit in `src/config/site.ts` stehen. Das Format der Init-Eingabe wurde erweitert: `site.url` und `seo` inklusive `manifest` sind jetzt Pflichtbestandteile, Header/Footer/Features sind optional. `project-input.example.json` wurde aktualisiert.

Alte Eingaben ohne SEO-Block werden nicht still interpretiert, sondern vom strikten Schema abgelehnt.

## Tests

Neu ist `tests/blueprint-config-init.test.mjs` mit Node `node:test`. Abgedeckt sind:

- gueltige Initialisierung.
- fehlende Pflichtfelder.
- ungueltige URL.
- ungueltige E-Mail.
- optionale Adresse.
- unbekannte Felder.
- Demo-/Blueprint-Marker.
- Preview ohne Dateiveraenderung.
- Write mit erlaubten Zielen.
- Force-Verhalten.
- Idempotenz.
- Rollback bei Fehler.
- Placeholder-Checker ohne kundenspezifische Marker im generischen Script.

## Bewusst Nicht Umgesetzt

Nicht umgesetzt wurden KI-CMS, Service-Schema, Route Registry, SEO-Komplettumbau, Header-/Footer-Redesign, Motion-Redesign, optionale Module, Formular-Backend, Deployment und eine Extraktion der Baumpflege-Contentmodule.

## Offene Punkte

- Projektweit existieren weiterhin Baumpflege-spezifische Content-Dateien und Assets. Diese gehoeren in spaetere Content- und Modulphasen.
- Sitemap-Routen sind weiterhin projektspezifisch hart in `src/pages/sitemap.xml.ts` modelliert; eine Route Registry ist bewusst nicht Teil dieser Phase.
- Design-Tokens und Asset-Motive tragen weiterhin die Kundenreferenz. Theme-Extraction ist eine spaetere Aufgabe.
- Rechtstexte bleiben Platzhalter mit `noindex` bis zur menschlichen Freigabe.
