# Entscheidungsprotokoll

Neue Einträge unten anhängen. Format: Datum, Entscheidung, Begründung, ggf. verworfene Alternativen.

---

## 2026-12-01 – Static Site mit Astro statt Baukasten oder CMS

**Entscheidung:** Neuaufbau als statische Website mit Astro und TypeScript (strict).

**Begründung:** Schnell, sicher, wartungsarm, gut für Suchmaschinen, günstig bzw. kostenlos zu hosten. Komponenten wie in modernen Frameworks, aber ohne JavaScript im Browser, wo keins nötig ist.

**Verworfen:**
- Reines HTML/CSS – zu viel Duplikation (Kopf, Fuß, Öffnungszeiten auf jeder Seite).
- Eleventy – möglich, aber Template-Sprachen statt Komponenten.
- SvelteKit / Next.js / Nuxt – überdimensioniert ohne Login, Datenbank oder Shop.
- WordPress – laufende Update- und Sicherheitspflege.

## 2026-12-01 – Kein CMS, Inhalte als Dateien im Repository

**Entscheidung:** Inhalte liegen als YAML/Markdown in `src/content/` und werden über Astro Content Collections mit Zod-Schemas validiert. Pflege vorerst durch den Entwickler im Code.

**Begründung:** Wunsch des Entwicklers (keine Begeisterung für CMS-Lösungen). Schema-Validierung verhindert, dass fehlerhafte Inhalte live gehen.

**Später möglich:** eigenes Mini-Admin (Formular, das per GitHub-API committet) oder Pflege einzelner Dateien über den GitHub-Webeditor. Die Datenstruktur ist darauf ausgelegt.

## 2026-12-01 – Datenschutzfreundlich ohne Cookie-Banner

**Entscheidung:** Kein Tracking, Schriften selbst gehostet (Fontsource), keine eingebetteten Karten. „Route planen“ ist ein normaler Link zu Google Maps.

**Begründung:** Kein Cookie-Banner nötig, keine Datenübertragung an Dritte beim Seitenaufruf.

## 2026-12-01 – Gestaltung

**Entscheidung:** Mobile-first. Farben aus dem bestehenden Logo: Aubergine (`#5a1e4b`) und Weizengold (`#c99a3f`) auf warmem Creme (`#fbf6ee`) statt des alten schwarzen Hintergrunds. *Überholt durch „Theming nach Logo“ (02.12.2026).* Schriften: Fraunces (Überschriften), Source Sans 3 (Text). Plain CSS mit Custom Properties, kein Tailwind.

## 2026-12-01 – Modell für den Brotkalender

**Entscheidung:** Ein Eintrag pro Backware mit `days: daily` (optional `except`) oder einer Liste von Wochentagen; Einschränkung auf gerade/ungerade Kalenderwochen per `{ day, weeks: even|odd }`. Anzeige alphabetisch sortiert.

**Begründung:** Bildet alle Sonderfälle der alten Seite ab (Knollenbrot außer mittwochs, Buchweizen-/Dinkel-Dreikornbrot donnerstags im Wochenwechsel), ohne Daten zu duplizieren. „Heute im Regal“ und die Kalenderseite nutzen dieselben Daten.

## 2026-12-01 – Zeitlogik im Browser, in deutscher Ortszeit

**Entscheidung:** Öffnungsstatus und „Heute im Regal“ werden im Browser berechnet, immer in der Zeitzone `Europe/Berlin` (über `Intl.DateTimeFormat`), Kalenderwochen nach ISO 8601. Sonntags zeigt „Heute im Regal“ das Montagsangebot.

**Begründung:** Die Seite ist statisch, der Build-Zeitpunkt ist für „heute“ wertlos. Ohne JavaScript bleiben sinnvolle Fallbacks (Hinweis + Link, statische Öffnungszeiten).

**Offen:** Feiertage werden noch nicht berücksichtigt. → erledigt, siehe Eintrag „Feiertage Baden-Württemberg“.

## 2026-12-01 – Weiterleitungen alter URLs über das Hosting

**Entscheidung:** 301-Weiterleitungen der alten URLs werden in der Hosting-Konfiguration hinterlegt, nicht über Astros `redirects`.

**Begründung:** Alte und neue URLs unterscheiden sich teils nur in der Groß-/Kleinschreibung (`/Brotkalender` → `/brotkalender`); Astro würde unter Windows beim Build kollidierende Dateien erzeugen.

## 2026-12-01 – URLs ohne Slash am Ende

**Entscheidung:** `trailingSlash: 'never'` und `build.format: 'file'` – Seiten werden als `brotkalender.html` erzeugt und unter `/brotkalender` ausgeliefert.

## 2026-12-01 – Projektdokumentation im Repository

**Entscheidung:** Ordner `docs/` im Repository-Root als dauerhaftes Gedächtnis für Entscheidungen, Kontext und Stolperfallen (siehe [README.md](README.md)).

## 2026-12-01 – CI mit GitHub Actions

**Entscheidung:** Workflow `.github/workflows/ci.yml` führt bei jedem Pull Request und jedem Push auf `main` `npm ci` und `npm run build` aus (Typprüfung, Schema-Validierung der Inhalte, Build). Node-Version zentral in `.node-version` (26), wird von CI und fnm gleichermaßen gelesen.

**Begründung:** Fehler in Code oder Inhaltsdateien fallen vor dem Merge auf, nicht erst beim Deployment. Deployment ist bewusst noch nicht Teil des Workflows, da das Hosting noch nicht gewählt ist.

## 2026-12-01 – Sortiment als eigene Collection, Backtage nur im Brotkalender

**Entscheidung:** Produktbeschreibungen liegen als Markdown in `src/content/products/` (eine Datei pro Produkt) mit Eigenschaften (`tags`) und Verweisen auf Einträge im Brotkalender (`calendar`, über `reference()`). Die Backtage werden daraus berechnet; Produkte ohne festen Backtag bekommen `availability` (z. B. „nur auf Bestellung“).

**Begründung:** Backtage nur an einer Stelle pflegen. Die alte Seite hatte genau dadurch Widersprüche (siehe unten). Die Allergien-Seite erzeugt ihre Listen ebenfalls aus den `tags`.

## 2026-12-01 – Widersprüche bei Backtagen: Brotkalender gilt

**Entscheidung:** Wo die alte Seite „Aktuell“ andere Backtage nannte als der Brotkalender (Stand 01.2025), gilt der Brotkalender. Betroffen: Buchweizenbrot („Mo und Do“ vs. Do nur in geraden KW), Dinkel-Dreikornbrot („Di und Do“ vs. Do nur in ungeraden KW), Emmer-Urkornbrot („Mo, Mi, Sa“ vs. Mi, Sa), Pane Vegan („am Wochenende“ vs. Fr, Sa).

**Offen:** Mit dem Inhaber klären, ob der Brotkalender aktuell ist.

## 2026-12-01 – Keine gesundheitsbezogenen Werbeaussagen

**Entscheidung:** Aussagen der alten Seite, die Wirkungen auf die Gesundheit versprechen, wurden nicht übernommen: Buchweizen „reguliert den Blutzuckerspiegel“ / „natürlicher Blutdrucksenker“, Nährstoffangaben in % NRV beim Pane Vegan, „FODMAPs abgebaut, deutlich bekömmlicher“, sowie der Abschnitt über Bisphenol A, Weichmacher und Lebensmittelindustrie auf der Allergien-Seite.

**Begründung:** Gesundheitsbezogene Angaben sind nach der EU-Health-Claims-Verordnung (VO (EG) Nr. 1924/2006) nur mit zugelassenen Formulierungen erlaubt und ein häufiger Abmahngrund. Nährwertangaben setzen belastbare Analysen voraus. Kann bei Bedarf mit geprüften Formulierungen wieder ergänzt werden.

## 2026-12-01 – Impressum und Datenschutz

**Entscheidung:** Impressum mit den Angaben der alten Seite (jetzt nach § 5 DDG statt TMG), Daten zentral in `src/config/site.ts` (`legal`). E-Mail-Adresse als normaler `mailto:`-Link statt „(ät)“-Schreibweise. Kein Link auf die EU-OS-Plattform (seit Juli 2025 eingestellt). Datenschutzerklärung neu und kurz, da keine Cookies, kein Tracking und keine Drittinhalte. Der Abschnitt zum Hosting ist als sichtbarer Platzhalter markiert und muss vor dem Go-live ergänzt werden.

**Hinweis:** Keine Rechtsberatung – vor dem Go-live prüfen lassen.

## 2026-12-01 – Mobile Navigation

**Entscheidung:** Unter 60rem Breite klappt die Navigation über eine „Menü“-Schaltfläche auf (`aria-expanded`, CSS `:has()`). Ohne JavaScript bleibt die Navigation dauerhaft sichtbar.

## 2026-12-01 – Feiertage Baden-Württemberg: geschlossen

**Entscheidung:** An den gesetzlichen Feiertagen in Baden-Württemberg (inkl. Heilige Drei Könige, Fronleichnam, Allerheiligen) gelten beide Filialen als geschlossen. Die Feiertage werden im Code berechnet (`src/lib/holidays.ts`, Osterformel nach Meeus/Jones/Butcher), nicht gepflegt. Öffnungsstatus und „Heute frisch im Regal“ springen auf den nächsten regulären Öffnungstag. Heiligabend und Silvester sind keine gesetzlichen Feiertage (siehe Eintrag „Sondertage“).

**Annahme:** Die Bäckerei hat an allen gesetzlichen Feiertagen geschlossen – Entwickler klärt das noch mit dem Inhaber (Stand 01.12.2026).

## 2026-12-01 – Unit-Tests mit Vitest

**Entscheidung:** Vitest für reine Logik in `src/lib/` (Testdateien `*.test.ts` direkt daneben). `npm test` läuft in der CI vor dem Build.

**Begründung:** Datums- und Feiertagslogik ist fehleranfällig (Ostern, Kalenderwochen, Jahreswechsel, Sommerzeit) und im Browser schlecht manuell zu prüfen.

## 2026-12-01 – Sondertage: Heiligabend und Silvester wie samstags

**Entscheidung:** An Heiligabend (24.12.) und Silvester (31.12.) gelten in beiden Filialen die Samstags-Öffnungszeiten (Vorgabe des Entwicklers). Gepflegt in `src/config/special-days.ts` (`hoursLike`). Rangfolge pro Datum: gesetzlicher Feiertag (geschlossen) vor Sondertag vor regulärem Wochentag (`getDayRule`). Fällt ein Sondertag auf einen Sonntag, bleibt geschlossen. Der Öffnungsstatus nennt den Sondertag, z. B. „Geöffnet bis 12:00 Uhr (Heiligabend)“; die Filialkarten zeigen einen Hinweis unter den Öffnungszeiten – aber nur, wenn ein Sondertag in den nächsten 4 Wochen liegt (`specialDayNoticeDaysAhead = 28`, berechnet im Browser). Ohne JavaScript bleibt der Hinweis ausgeblendet; der Live-Status ist dann ohnehin nicht verfügbar.

**Annahmen, offen:** Ob bei Heiligabend/Silvester am Sonntag doch geöffnet ist, und ob der Brotkalender an diesen Tagen dem Wochentag oder dem Samstag folgt („Heute im Regal“ zeigt derzeit das Angebot des tatsächlichen Wochentags).

**Später:** Einmalige Ausnahmen (Betriebsurlaub, Brückentage) als Datumsbereiche ergänzen.

## 2026-12-02 – Theming nach Logo, Favicon

**Entscheidung:** Farben direkt aus dem Logo (Datei von 2005, nur als JPG vorhanden) gemessen: Aubergine `#6a0040`, Bernstein `#fcb40f`, Weizenbraun `#b45a06`. Weißer Grund statt Creme (passte laut Entwickler nicht zum Logo), gedämpfte Abschnitte in leichtem Aubergine-Ton (`#f8f3f6`). Kopfzeile zeigt das breite Logo mit Bernstein-Linie, Rabatt-Band in Bernstein mit Aubergine-Schrift, Fußzeile Aubergine mit Bernstein-Links, Startseiten-Hero mit quadratischem Logo (nur Desktop).

**Farb-Tokens:** Komponenten verwenden ausschließlich semantische Variablen (`--colour-bg`, `--colour-primary`, `--colour-on-accent`, `--colour-logo-plate` …) aus `src/styles/global.css`, keine festen Farbwerte. So muss der geplante Darkmode nur die Tokens überschreiben.

**Logo:** Originale in `src/assets/logo/source/`; daraus freigestellte PNGs (Weiß → transparent mit weichem Übergang, zugeschnitten), ausgeliefert über Astro `<Image>` als WebP. Auf dunklem Grund ist das Logo nicht lesbar, daher Token `--colour-logo-plate` für eine helle Unterlage. Ein Vektor-Logo (SVG) wäre weiterhin wünschenswert.

**Favicon:** `public/favicon.svg` von Hand aus dem Logo abgeleitet (schräges Bernstein-Band, kursives „F“, Schwung), dazu `favicon.ico` (32 px), `apple-touch-icon.png` (180 px) und `icon-192/512.png` auf weißem Grund. `theme-color` `#6a0040`.

## 2026-12-02 – Darkmode nach Systemeinstellung

**Entscheidung:** Der Darkmode folgt standardmäßig der Systemeinstellung (ohne JavaScript). Er betrifft nur die semantischen Farb-Tokens; `color-scheme: light dark` passt Scrollleisten und Formularelemente an. Zwei `theme-color`-Angaben je Farbschema.

**Farben:** Dunkler Grund mit Aubergine-Stich (`#1b1218`), Aubergine für Links/Schaltflächen auf `#ec9ac4` aufgehellt, Bernstein bleibt (Rabatt-Band ist in beiden Modi bernsteinfarben, daher eigene Tokens `--colour-on-accent-strong` und `--colour-on-accent-soft`). Alle geprüften Text/Hintergrund-Paare erfüllen WCAG AA (mind. 6,9:1).

**Logo:** Liegt im Darkmode auf einer weißen Unterlage (`--colour-logo-plate`), da es freigestellt auf dunklem Grund nicht lesbar ist. Das Favicon-SVG hellt den Schwung bei dunklem Browser-Design auf.

*Ergänzt durch „Hell/Dunkel-Umschalter“ (02.12.2026).*

## 2026-12-02 – Hell/Dunkel-Umschalter

**Entscheidung:** Ein Button in der Kopfzeile wechselt zwischen hell und dunkel. Kein dritter Zustand „System“: Entspricht die neue Wahl der Systemeinstellung, wird die gespeicherte Wahl gelöscht und die Website folgt wieder dem System (`getChoiceAfterToggle` in `src/lib/theme.ts`, getestet).

**Technik:**
- Farb-Tokens als `light-dark(hell, dunkel)` in `global.css`; das Farbschema steuert `color-scheme` am `html`-Element (`light dark` bzw. per `data-theme="light|dark"` erzwungen). Jede Farbe steht damit nur einmal. `light-dark()` wird seit 2024 von allen aktuellen Browsern unterstützt.
- Die Wahl liegt in `localStorage` (Schlüssel `theme`). Ein kleines Inline-Skript im `<head>` (BaseLayout, `is:inline`) setzt sie vor dem ersten Zeichnen, damit beim Laden nichts aufblitzt.
- Ohne JavaScript bleibt der Button ausgeblendet; die Website folgt dann der Systemeinstellung.
- `theme-color` und Favicon folgen weiterhin der Systemeinstellung, nicht der manuellen Wahl (bewusst einfach gehalten).

**Datenschutz:** `localStorage` für eine vom Besucher ausgelöste Funktion ist unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG), daher kein Banner nötig; Abschnitt in der Datenschutzerklärung ergänzt.

**Achtung Hosting:** Wird später eine Content-Security-Policy gesetzt (z. B. über `_headers` bei Cloudflare Pages), muss das Inline-Skript per Hash erlaubt werden.

## 2026-12-02 – Hosting bei Cloudflare: Konfiguration im Repo

**Entscheidung:** Gehostet wird bei Cloudflare. Die hosting-spezifische Konfiguration liegt als Dateien in `public/` und landet mit dem Build in `dist/`:
- `_redirects`: 301-Weiterleitungen der alten Baukasten-URLs (`/Home`, `/Aktuell` → `/sortiment`, `/Allergien-und-Co`, `/Brotkalender`, `/ImpressumDatenschutzerklaerung` → `/impressum`) inkl. der alten Mobil-Varianten (`/Brotkalender/mobile/` usw.) per Platzhalter-Regel. Cloudflare vergleicht Pfade mit Groß-/Kleinschreibung, `/Brotkalender` und `/brotkalender` kollidieren also nicht.
- `_headers`: HSTS (1 Jahr, bewusst ohne `includeSubDomains`, solange unklar ist, welche Subdomains bei der Telekom noch genutzt werden), `nosniff`, Referrer-Policy, Permissions-Policy, Schutz vor Einbetten in fremde Seiten (`frame-ancestors 'none'`, `X-Frame-Options`), ein Jahr Cache für `/_astro/*`, `noindex` für `*.workers.dev`.
- Eigene 404-Seite (`src/pages/404.astro`).

**Hinweis aus der Cloudflare-Doku (02.12.2026):** Für neue Astro-Projekte empfiehlt Cloudflare inzwischen **Workers mit Static Assets** statt Pages. `_redirects` und `_headers` funktionieren in beiden gleich; statische Anfragen sind in beiden kostenlos. Workers braucht zusätzlich eine `wrangler.jsonc`, Pages nicht. Entscheidung siehe „Cloudflare Workers statt Pages“.

## 2026-12-02 – Content-Security-Policy über Astro

**Entscheidung:** Die CSP erzeugt Astro selbst (`security.csp` in `astro.config.mjs`) als `<meta>`-Element pro Seite, mit Hashes aller Skripte und Styles, die sich bei jedem Build automatisch aktualisieren. Weitere Direktiven (`default-src 'self'` usw.) stehen in der Konfiguration. `frame-ancestors` ist per `<meta>` nicht möglich und steht deshalb in `_headers`.

**Theme-Skript:** Astro hasht `is:inline`-Skripte nicht. Das Skript für die Hell/Dunkel-Wahl steht deshalb als Text im Frontmatter von `BaseLayout.astro`; sein SHA-256-Hash wird beim Build berechnet und per `Astro.csp.insertScriptHash` eingetragen.

**Begründung:** Von Hand gepflegte Hashes in `_headers` würden bei jeder Skriptänderung brechen.

**Hinweis:** Die CSP greift nicht im Dev-Server, nur im Build (`npm run build` + `npm run preview`). Externe Skripte, Styles, Bilder oder iframes (z. B. eine eingebettete Karte) müssten in `astro.config.mjs` freigegeben werden.

## 2026-12-02 – Cloudflare Workers (Static Assets) statt Pages

**Entscheidung (Entwickler):** Hosting über Cloudflare Workers mit Static Assets, Deployment über Workers Builds aus GitHub. Konfiguration in `wrangler.jsonc`: kein Worker-Code (`main` fehlt), `assets.directory: ./dist`, `html_handling: auto-trailing-slash` (passt zu `build.format: 'file'`: `/brotkalender` liefert `brotkalender.html`), `not_found_handling: 404-page`.

**Begründung:** Cloudflare empfiehlt Workers für neue Astro-Projekte, neue Funktionen kommen dort; statische Anfragen sind kostenlos. Ausbaufähig, falls später ein Mini-Admin oder Formular eigenen Code braucht.

**Konsequenzen:**
- Die Domain muss bei Cloudflare verwaltet werden (Nameserver von der Telekom zu Cloudflare umstellen; Registrierung kann bei der Telekom bleiben). Vor dem Umzug alle bestehenden DNS-Einträge der Telekom übernehmen. Ob der Telekom-Tarif fremde Nameserver erlaubt, prüft der Entwickler.
- Die Weiterleitung `baeckereifuerll.de` → `www.baeckereifuerll.de` wird eine Cloudflare-Regel.
- Vorschau-URLs (`*.workers.dev`) bekommen `noindex` nicht automatisch – steht in `_headers`.
- `/seite.html` wird mit 307 (nicht 301) auf `/seite` umgeleitet; unkritisch, da intern nur Adressen ohne Endung verlinkt sind und jede Seite ein Canonical-Tag hat.
- Wrangler ist bewusst keine Projekt-Abhängigkeit: Workers Builds ruft `npx wrangler deploy` (Produktion, `main`) bzw. `npx wrangler preview` (andere Branches) auf.
- `wrangler preview` verlangt einen – auch leeren – `previews`-Block in `wrangler.jsonc` (erster Vorschau-Build am 03.12.2026 daran gescheitert). `workers_dev` und `preview_urls` stehen ausdrücklich auf `true`.
- Ohne `wrangler.jsonc` richtet Wrangler das Projekt beim Deploy selbst ein (Astro-Cloudflare-Adapter, KV- und Images-Bindings). So geschehen beim ersten Produktions-Build, als `main` die Datei noch nicht hatte – nur im Build-Container, nicht im Repo.
- Markdown-Syntax-Highlighting ist abgeschaltet (`markdown.syntaxHighlight: false`): Shiki setzt Inline-Styles, die die CSP blockieren würde; die Inhalte enthalten keinen Code.

## 2026-12-02 – launch.json im Repository

**Entscheidung:** Die Startkonfiguration für die Browser-Vorschau der Claude-Desktop-App liegt in `.claude/launch.json` im Repo (versioniert), nicht mehr im übergeordneten Ordner `Development\Web`. Sitzungen werden direkt im Repo-Ordner gestartet. `.claude/settings.local.json` ist in `.gitignore`.

## 2026-12-03 – Canonical-Adressen ohne .html, Fehlerseite mit noindex

**Problem:** Mit `build.format: 'file'` liefert `Astro.url.pathname` im Build `/brotkalender.html` bzw. `/index.html`. Canonical-Tag und `og:url` zeigten dadurch auf Adressen, die Cloudflare per 307 weiterleitet; die Startseite hatte `/index.html` als Canonical, und „Start“ wurde in der Navigation im Build nicht als aktuelle Seite markiert.

**Lösung:** `toPublicPath()` in `src/lib/page-path.ts` (getestet) wandelt den Pfad in die öffentliche Adresse um (`/brotkalender`, `/`); genutzt in `BaseLayout.astro` (Canonical, `og:url`) und `SiteHeader.astro` (`aria-current`).

**Fehlerseite:** `BaseLayout` hat die Option `noindex` (setzt `<meta name="robots" content="noindex">` statt Canonical); die 404-Seite nutzt sie, da `/404` direkt aufgerufen mit Status 200 ausgeliefert wird.

**Beobachtung:** Cloudflare wendet `_headers` nicht auf die Antwort der 404-Seite (`not_found_handling`) an. Unkritisch: Die Seite ist statisch und hat ihre CSP als `<meta>`-Element.

