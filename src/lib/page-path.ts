// Öffentliche Adresse einer Seite aus dem Pfad, den Astro beim Rendern liefert.
// Mit build.format 'file' ist das im Build z. B. "/brotkalender.html" bzw. "/index.html",
// ausgeliefert werden die Seiten aber ohne Endung ("/brotkalender", "/").

/**
 * Wandelt einen von Astro gelieferten Pfad in die öffentliche Adresse ohne ".html" um.
 * @param pathname Pfad aus Astro.url.pathname
 * @returns Öffentliche Adresse, z. B. "/" oder "/brotkalender"
 */
export function toPublicPath(pathname: string): string {
  const withoutExtension = pathname.replace(/\.html$/, '');
  const withoutIndex = withoutExtension.replace(/(^|\/)index$/, '$1');
  const withoutTrailingSlash = withoutIndex.length > 1 ? withoutIndex.replace(/\/$/, '') : withoutIndex;
  return withoutTrailingSlash === '' ? '/' : withoutTrailingSlash;
}
