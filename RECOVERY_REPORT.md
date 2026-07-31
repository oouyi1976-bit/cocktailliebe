# Wiederherstellung CocktailLiebe

Stand: 31. Juli 2026

## Quellen

- Öffentlich ausgelieferter Produktionsstand: `https://cocktailliebe.pages.dev/`
- Ursprüngliches Cloudflare-Pages-Deployment: `https://1f25dfe3.cocktailliebe.pages.dev/`
- Im Cloudflare-Dashboard erfasstes Deployment-Manifest: 117 Dateien

## Wiederhergestellt

- 117 von 117 Dateien des ursprünglichen Deployments unter `recovery/original/`
- 94 öffentlich referenzierte Dateien der aktuellen Produktionsversion unter `recovery/live/`
- 26 aktuelle HTML-Seiten als editierbare Snapshots unter `src/snapshots/site/`
- gemeinsame lokale Schriften, Bilder, Pinterest-Dateien und Website-Assets unter `public/`
- Astro-Konfiguration, Sitemap, Build-Skripte, zentrale Layout-Komponenten und Datenmodule
- das exakte 117-Dateien-Manifest unter `recovery/deployment-assets.json`

## Neue Seite

- Route: `/alkoholfrei/erdbeer-minze-mocktail/`
- reguläre Astro-Seite mit Recipe- und Breadcrumb-Schema
- neues markenfreies Rezeptbild und vier neue markenfreie Produktbilder
- vier am 31. Juli 2026 direkt auf Amazon.de auf Produktart, Titel, Bestellmöglichkeit und Verfügbarkeit geprüfte Produkte:
  - Amazon Basics Barbesteck Set – ASIN `B09KH8KF7B`
  - Tala Jigger 25 ml / 50 ml – ASIN `B0034ZAML0`
  - Etens Barsieb – ASIN `B0C5W1WTGW`
  - Westmark Caipirinha-Stößel – ASIN `B0071JWL7I`
- alle Produktlinks zentral in `src/data/affiliateProducts.ts`, jeweils mit `tag=epic05e-21`
- eigene WebP-Bilder unter `public/images/cocktails/` und `public/images/products/erdbeer-minze/`
- Quellbilder unter `assets/generated-sources/erdbeer-minze/`
- verwendete Bildprompts unter `IMAGE_PROMPTS.md`

## Lokale Qualitätsprüfung

- `npm install`: erfolgreich, 210 Pakete, keine gemeldeten Schwachstellen
- `npm run build`: erfolgreich, 26 Astro-Routen und 27 HTML-Dateien einschließlich statischer 404-Seite
- `npm run check:links`: erfolgreich, alle internen Links und lokalen Assets der 27 HTML-Dateien auflösbar
- `npm run check:quality`: erfolgreich, neue Route, Meta-Daten, Schemas, Affiliate-Attribute und Bildreferenzen geprüft
- `npm audit`: 0 Schwachstellen
- Browserprüfung bei 1440 px, 1024 px, 390 px und 360 px ohne horizontalen Überlauf
- alle relevanten Rezept-, Produkt- und internen Empfehlungsbilder laden mit gültigen natürlichen Abmessungen
- keine JavaScript-Fehler in der lokalen Browserkonsole
- Screenshots:
  - `marketing/quality-check/screenshots/erdbeer-minze-desktop.png` (1440 × 3445 px)
  - `marketing/quality-check/screenshots/erdbeer-minze-mobile.png` (390 × 6912 px)

## Veröffentlichung

- Öffentliches GitHub-Repository: `https://github.com/oouyi1976-bit/cocktailliebe`
- Cloudflare-Pages-Produktionsprojekt: `cocktailliebe`
- Produktions-URL: `https://cocktailliebe.pages.dev/`
- Deployment vom 31. Juli 2026: `https://7846a3b5.cocktailliebe.pages.dev/`
- Neue Live-Seite: `https://cocktailliebe.pages.dev/alkoholfrei/erdbeer-minze-mocktail/`
