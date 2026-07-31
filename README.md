# CocktailLiebe

Wiederhergestelltes statisches Astro-Projekt der CocktailLiebe-Webseite.

## Entwicklung

```bash
npm install
npm run dev
```

## Prüfung

```bash
npm run build
npm run check:links
npm run check:quality
```

Der Build wird nach `dist/` geschrieben und ist für Cloudflare Pages vorbereitet.

## Aufbau der Wiederherstellung

- `src/pages/[...path].astro` erzeugt die rekonstruierten Bestandsseiten aus den editierbaren HTML-Snapshots unter `src/snapshots/site/`.
- Neue und künftig überarbeitete Seiten werden als reguläre Astro-Seiten unter `src/pages/` gepflegt.
- Gemeinsamer Header, Footer und SEO-Layout liegen unter `src/components/` beziehungsweise `src/layouts/`.
- Der wiederhergestellte Designstand liegt in `src/styles/recovered.css`.
- Lokale Bilder und sonstige statische Assets liegen unter `public/`.
- Das ursprüngliche Deployment-Manifest und die unveränderten Sicherungen liegen lokal unter `recovery/`; diese umfangreichen Sicherungen sind bewusst von Git ausgeschlossen.
