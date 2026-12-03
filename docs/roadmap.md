# Roadmap

Stand: 02.12.2026 (abends)

## Phasen

1. **Bestandsaufnahme und Inhalte** – teilweise erledigt
   - [x] Alte Website analysiert (siehe [project-context.md](project-context.md))
   - [x] Öffnungszeiten, Brotkalender und Neuigkeiten übernommen
   - [x] Inhalte der Seiten „Aktuell“ und „Allergien und Co.“ übernommen
   - [x] Impressum übernommen, Datenschutzerklärung neu geschrieben
   - [ ] Impressum/Datenschutz vom Inhaber bzw. fachkundig prüfen lassen
   - [ ] Widersprüche bei Backtagen zwischen alter „Aktuell“-Seite und Brotkalender klären (siehe decisions.md)
   - [x] Logo erhalten (nur JPG von 2005)
   - [ ] Logo als Vektordatei (SVG) – falls irgendwo vorhanden – und Fotos beim Inhaber besorgen
   - [ ] Neue Fotos: Backstube, Laden, Team, Brote, Torten
   - [ ] Geschätzte Daten der Neuigkeiten prüfen (siehe `src/content/news/`)
2. **Struktur und Design** – Grundlage steht
   - [x] Farben, Schriften, mobile-first Grundlayout
   - [x] Echtes Logo einbinden, Favicon daraus ableiten, Farben nach Logo (weißer Grund)
   - [x] Darkmode nach Systemeinstellung (`prefers-color-scheme`)
   - [x] Hell/Dunkel-Umschalter in der Kopfzeile (Wahl im localStorage)
3. **Umsetzung** – begonnen
   - [x] Astro-Projekt, Content Collections, Startseite, Brotkalender
   - [x] Live-Öffnungsstatus und „Heute frisch im Regal“
   - [x] Strukturierte Daten (schema.org/Bakery)
   - [x] Seite Sortiment (Produkte mit Beschreibung, Zutaten, Backtagen, Filter)
   - [ ] Seite Torten & Bestellungen
   - [x] Seite Allergien & Unverträglichkeiten
   - [x] Seite Über uns (Handwerk, Regionalität, Nachhaltigkeit)
   - [ ] Eigene Seite bzw. Archiv für Neuigkeiten
   - [x] Impressum und Datenschutz (inkl. Hosting-Abschnitt Cloudflare)
   - [x] Eigene 404-Seite (mit noindex)
   - [x] Canonical-Adressen und `og:url` ohne `.html`
   - [x] Mobile Navigation mit Menü-Schaltfläche
   - [x] Feiertage (Baden-Württemberg) im Öffnungsstatus und bei „Heute im Regal“
   - [x] Sondertage: Heiligabend und Silvester wie samstags
   - [ ] Einmalige Ausnahmen (Betriebsurlaub, Brückentage) pflegbar machen
   - [ ] Open-Graph-Bild für Social-Media-Vorschauen
4. **Pflege-Workflow**
   - [x] README mit Anleitung zur Inhaltspflege
   - [x] CI: Build-Prüfung bei jedem PR (GitHub Actions)
   - [x] Unit-Tests mit Vitest für Datums-, Feiertags- und Öffnungslogik, in CI eingebunden
   - [ ] Später optional: eigenes Mini-Admin
5. **Go-live**
   - [x] Hosting gewählt: Cloudflare Workers (Static Assets), Konfiguration in `wrangler.jsonc`
   - [x] Cloudflare-Konto angelegt, Workers Builds mit GitHub verbunden; Node 26 funktioniert
   - [ ] Nach dem Merge: automatisch angelegten KV-Namespace `SESSION` im Cloudflare-Konto löschen (Überbleibsel des ersten Produktions-Builds)
   - [ ] Klären, ob der Telekom-Tarif fremde Nameserver erlaubt (Voraussetzung für die eigene Domain bei Workers)
   - [x] 301-Weiterleitungen der alten URLs (`public/_redirects`)
   - [x] Sicherheits- und Cache-Header (`public/_headers`), Content-Security-Policy über Astro
   - [ ] Weiterleitungen und Header auf der Vorschau-URL prüfen
   - [ ] Nameserver zu Cloudflare umziehen, vorher alle DNS-Einträge der Telekom übernehmen
   - [ ] Weiterleitung `baeckereifuerll.de` → `www.baeckereifuerll.de` (Cloudflare-Regel)
   - [ ] DNS umstellen, HTTPS prüfen
   - [ ] Google-Unternehmensprofil prüfen, Telekom-Baukasten kündigen

## Branches und PRs

| Branch | Inhalt | Status |
|---|---|---|
| `feature/astro-setup` | Astro-Grundgerüst, Startseite, Brotkalender, docs | [PR #1](https://github.com/SirPatschiii/baeckerei-fuerll/pull/1) gemergt |
| `ci/build-check` | GitHub-Actions-Workflow für den Build | [PR #2](https://github.com/SirPatschiii/baeckerei-fuerll/pull/2) gemergt |
| `feature/content-pages` | Sortiment, Allergien, Über uns, Impressum, Datenschutz, mobiles Menü | [PR #3](https://github.com/SirPatschiii/baeckerei-fuerll/pull/3) gemergt |
| `feature/public-holidays` | Feiertage BW, Sondertage Heiligabend/Silvester, Vitest | [PR #4](https://github.com/SirPatschiii/baeckerei-fuerll/pull/4) gemergt |
| `feature/theming` | Logo, Favicon, Farben nach Logo, Darkmode, Umschalter | [PR #5](https://github.com/SirPatschiii/baeckerei-fuerll/pull/5) gemergt |
| `feature/cloudflare-workers` | Hosting-Konfiguration (Workers), CSP, 404, Datenschutz-Hosting, launch.json | in Arbeit |
