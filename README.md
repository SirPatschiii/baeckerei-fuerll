# Bäckerei-Konditorei Fürll – Website

Neue Website der Bäckerei-Konditorei Reinhard Fürll (Hüffenhardt & Haßmersheim), gebaut mit [Astro](https://astro.build) als statische Seite.

## Entwicklung

Voraussetzung: Node.js in der Version aus `.node-version` (aktuell 26). Mit fnm wird sie beim Wechsel in den Ordner automatisch verwendet.

Bei jedem Pull Request prüft GitHub Actions automatisch, ob die Seite fehlerfrei baut (`.github/workflows/ci.yml`).

```sh
npm install      # Abhängigkeiten installieren
npm run dev      # Entwicklungsserver unter http://localhost:4321
npm test         # Unit-Tests (Vitest)
npm run build    # Typprüfung und Build nach dist/
npm run preview  # gebaute Seite lokal ansehen
```

## Inhalte pflegen

Alle Inhalte liegen als Dateien in `src/content/` und werden beim Build gegen ein Schema geprüft (`src/content.config.ts`). Ein Tippfehler im Format lässt den Build fehlschlagen, statt eine kaputte Seite zu veröffentlichen.

| Was | Datei |
|---|---|
| Filialen, Öffnungszeiten, Rabattzeiten | `src/content/shops.yaml` |
| Brot- und Brötchenkalender | `src/content/bread-calendar.yaml` |
| Neuigkeiten | `src/content/news/*.md` (eine Datei pro Meldung) |
| Sortiment (Beschreibungen, Eigenschaften) | `src/content/products/*.md` (eine Datei pro Produkt, Backtage über `calendar`) |
| Impressum-Angaben | `src/config/site.ts` (`legal`) |
| Name, Instagram, Stand des Brotkalenders | `src/config/site.ts` |
| Sondertage (z. B. Heiligabend wie samstags) | `src/config/special-days.ts` |

Eine neue Meldung ist eine neue Markdown-Datei mit diesem Kopf:

```md
---
title: Überschrift
date: 2026-03-01
summary: Ein Satz für die Übersicht.
pinned: false # true = immer oben und aufgeklappt
---

Text der Meldung …
```

## Aufbau

```
src/
  components/   wiederverwendbare Bausteine (Kopf, Fuß, Filialkarte, Heute im Regal)
  config/       zentrale Angaben zur Bäckerei
  content/      Inhalte (YAML und Markdown)
  layouts/      Grundlayout aller Seiten
  lib/          Logik für Öffnungszeiten, Brotkalender und deutsche Ortszeit
  pages/        Seiten, eine Datei pro URL
  styles/       globale Gestaltung
```
