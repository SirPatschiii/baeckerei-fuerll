# Roadmap

Stand: 01.12.2026

## Phasen

1. **Bestandsaufnahme und Inhalte** – teilweise erledigt
   - [x] Alte Website analysiert (siehe [project-context.md](project-context.md))
   - [x] Öffnungszeiten, Brotkalender und Neuigkeiten übernommen
   - [ ] Inhalte der Seiten „Aktuell“ und „Allergien und Co.“ übernehmen
   - [ ] Impressum und Datenschutzerklärung übernehmen und aktualisieren
   - [ ] Logo als Originaldatei (am besten SVG) und Fotos beim Inhaber besorgen
   - [ ] Neue Fotos: Backstube, Laden, Team, Brote, Torten
   - [ ] Geschätzte Daten der Neuigkeiten prüfen (siehe `src/content/news/`)
2. **Struktur und Design** – Grundlage steht
   - [x] Farben, Schriften, mobile-first Grundlayout
   - [ ] Echtes Logo einbinden, Favicon daraus ableiten
3. **Umsetzung** – begonnen
   - [x] Astro-Projekt, Content Collections, Startseite, Brotkalender
   - [x] Live-Öffnungsstatus und „Heute frisch im Regal“
   - [x] Strukturierte Daten (schema.org/Bakery)
   - [ ] Seite Sortiment (Produkte mit Beschreibung, Zutaten, Backtagen)
   - [ ] Seite Torten & Bestellungen
   - [ ] Seite Allergien & Unverträglichkeiten
   - [ ] Seite Über uns (Handwerk, Regionalität, Nachhaltigkeit)
   - [ ] Eigene Seite bzw. Archiv für Neuigkeiten
   - [ ] Impressum und Datenschutz (Pflicht vor Go-live)
   - [ ] Feiertage im Öffnungsstatus berücksichtigen
   - [ ] Open-Graph-Bild für Social-Media-Vorschauen
4. **Pflege-Workflow**
   - [x] README mit Anleitung zur Inhaltspflege
   - [x] CI: Build-Prüfung bei jedem PR (GitHub Actions)
   - [ ] Später optional: eigenes Mini-Admin
5. **Go-live**
   - [ ] Hosting wählen (Netlify / Cloudflare Pages / deutscher Webhoster)
   - [ ] Deployment aus GitHub einrichten
   - [ ] 301-Weiterleitungen der alten URLs in der Hosting-Konfiguration
   - [ ] DNS umstellen, HTTPS prüfen
   - [ ] Google-Unternehmensprofil prüfen, Telekom-Baukasten kündigen

## Branches und PRs

| Branch | Inhalt | Status |
|---|---|---|
| `feature/astro-setup` | Astro-Grundgerüst, Startseite, Brotkalender, docs | [PR #1](https://github.com/SirPatschiii/baeckerei-fuerll/pull/1) offen |
| `ci/build-check` | GitHub-Actions-Workflow für den Build | basiert auf `feature/astro-setup`, PR folgt |
