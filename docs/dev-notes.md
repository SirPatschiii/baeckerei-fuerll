# Entwicklungsnotizen

Technische Hinweise und Stolperfallen, die man sonst nur durch Ausprobieren wiederfindet.

## Umgebung

- Windows 11, PowerShell 7. Node.js 26 und fnm wurden am 01.12.2026 per winget installiert.
- Shells, die vor der Node-Installation gestartet wurden, finden `node`/`npm` erst nach einem Neuladen des PATH:
  ```powershell
  $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
  ```
- Git steht auf `core.autocrlf=true`. Dateien werden lokal mit LF geschrieben, Git meldet deshalb „LF will be replaced by CRLF“. Noch keine `.gitattributes` – bei Bedarf `* text=auto eol=lf` ergänzen.

## Versionen

- Astro 7.4, TypeScript 6, `@astrojs/check` für die Typprüfung im Build (`npm run build` = `astro check && astro build`).
- Content Layer API: Konfiguration in `src/content.config.ts`, Loader aus `astro/loaders` (`file()` für YAML, `glob()` für Markdown), Zod aus `astro/zod` (Zod 4).
- Collections laden ihre Einträge **nicht** in Dateireihenfolge – Sortierung immer explizit vornehmen (siehe `sortByName`, `getShops`).

## Astro-Eigenheiten

- Zeilenumbrüche zwischen Text und `{ausdruck}` **oder einem Inline-Element** (`<a>`, `<strong>`) am Zeilenanfang werden zusammengezogen – fehlendes Leerzeichen mit `{' '}` erzwingen. Prüfen nach dem Build (PowerShell):
  ```powershell
  Get-ChildItem dist\*.html | % { [regex]::Matches((Get-Content $_ -Raw), '[\p{L}\p{N},.:;!?)]<(strong|a |em)') | % Value }
  ```
- Code, der im Browser läuft (`<script>` in Komponenten), darf nichts aus `astro:content` importieren. Gemeinsame Logik liegt deshalb in `src/lib/` ohne Astro-Abhängigkeiten (Ausnahme: `src/lib/shops.ts`, nur serverseitig).
- Daten für Browser-Skripte werden als JSON in `data-*`-Attributen übergeben.
- Ein globales `[hidden] { display: none !important; }` sorgt dafür, dass das `hidden`-Attribut auch gegen `display: flex` in Komponenten gewinnt.
- `src/content.config.ts` darf nur Module ohne Astro-Laufzeit importieren (z. B. `src/lib/days.ts`, `src/lib/products.ts`).

## Lokale Vorschau

- `npm run dev` → http://localhost:4321
- `npm run build` + `npm run preview` → Vorschau des echten Builds. Nur hier greift die Content-Security-Policy (im Dev-Server nicht); CSP-Verstöße erscheinen in der Browser-Konsole. In `.claude/launch.json` als `astro-preview` (Port 4323).
- `_redirects` und `_headers` wirken erst bei Cloudflare, nicht in der lokalen Vorschau. Lokal testen ginge mit `npx wrangler dev` nach dem Build (lädt Wrangler beim ersten Aufruf herunter).
- Für die Browser-Vorschau in der Claude-Desktop-App liegt die Startkonfiguration in `.claude/launch.json` im Repo (`astro-dev`, `astro-preview`). Sitzungen dafür im Repo-Ordner starten. Die App meldet ggf. einen anderen Port, Astro läuft trotzdem auf 4321.

## Konventionen (aus CLAUDE.md)

- Kommentare auf Deutsch, Code auf Englisch (britische Schreibweise, z. B. `--colour-*`).
- Jede Funktion bekommt einen Kommentarheader (JSDoc auf Deutsch).
- Dateien enden mit einer Leerzeile.
- Arbeit nur auf Branches, Merge nach `main` nur per PR durch einen Menschen, Commits nur nach Rückfrage mit Vorschlag für die Commit-Message.

## CI

- Workflow: `.github/workflows/ci.yml` (Node aus `.node-version`, `npm ci`, `npm test`, `npm run build`).
- `npm ci` schlägt fehl, wenn `package-lock.json` nicht zu `package.json` passt – nach Änderungen an Abhängigkeiten immer die Lock-Datei mit committen.
- Die GitHub-CLI (`gh`) ist installiert und angemeldet; PRs können per `gh pr create` erstellt werden.

## Tests

- `npm test` (einmalig) bzw. `npx vitest` (Watch-Modus). Testdateien liegen als `*.test.ts` neben dem Code in `src/lib/`.
- Zeitabhängige Logik nimmt Datum bzw. `BerlinMoment` als Parameter entgegen, statt intern `new Date()` aufzurufen – so lässt sie sich mit festen Zeitpunkten testen (z. B. `getBerlinMoment(new Date('2026-12-25T10:00:00+01:00'))`).
- Datumsrechnung über `src/lib/calendar-date.ts` (Kalenderdatum ohne Zeitzone, intern UTC), nie mit lokalen `Date`-Methoden.
