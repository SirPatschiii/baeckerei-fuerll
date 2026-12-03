// @ts-check
import { defineConfig } from 'astro/config';

// Astro-Konfiguration für die Website der Bäckerei-Konditorei Fürll.
// Weiterleitungen von den alten Telekom-Baukasten-URLs (z. B. /Brotkalender) stehen in
// public/_redirects (Cloudflare), da sie sich nur in der Groß-/Kleinschreibung
// von den neuen URLs unterscheiden und unter Windows beim Build kollidieren würden.
export default defineConfig({
  site: 'https://www.baeckereifuerll.de',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  // Kein Syntax-Highlighting: Die Inhalte enthalten keinen Code, und Shiki (Standard) setzt
  // Inline-Styles, die mit der Content-Security-Policy nicht vereinbar sind.
  markdown: {
    syntaxHighlight: false,
  },
  // Content-Security-Policy als <meta>-Element; Astro berechnet die Hashes der Skripte und Styles bei jedem Build.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
      ],
    },
  },
});
