export const SITE_URL: string = 'https://markdrohan.vercel.app';
export const ROOT_ELEMENT_ID: string = 'root';

/** The light page is the main one for search engines, so the dark copy doesn't compete with it. */
export function mainPagePath(lang: string, path: string): string {
  return `/${lang}/light${path}`;
}

/** Where a project's page is, after the language and colour mode. */
export function projectPath(id: string): string {
  return `/work/${id}`;
}
