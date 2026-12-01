// @ts-check
import { defineConfig } from 'astro/config';

// Astro-Konfiguration für die Website der Bäckerei-Konditorei Fürll.
// Weiterleitungen von den alten Telekom-Baukasten-URLs (z. B. /Brotkalender) werden später
// in der Hosting-Konfiguration hinterlegt, da sie sich nur in der Groß-/Kleinschreibung
// von den neuen URLs unterscheiden und unter Windows beim Build kollidieren würden.
export default defineConfig({
  site: 'https://www.baeckereifuerll.de',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
