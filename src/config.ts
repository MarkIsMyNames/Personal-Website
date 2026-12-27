export const SITE_URL: string = 'https://markdrohan.vercel.app';
export const ROOT_ELEMENT_ID: string = 'root';

/** Where a project's page is, after the language. */
export function projectPath(id: string): string {
  return `/work/${id}`;
}
