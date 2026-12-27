import { localeHtmlPlugin } from '@markcom/i18n/vite';
import { coverageGate } from '@markcom/web-config/vitest';
import { createVitestProjects } from '@markcom/web-config/vitest-projects';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { projectPath, ROOT_ELEMENT_ID, SITE_URL } from './src/config.ts';
import { PROFILE_IMAGE, PROJECT_IDS } from './src/content.ts';
import { locales, type Lang } from './src/i18n/locales.ts';
import { tokens } from './src/styles/tokens.ts';

/** Lists every page in every language; the pages link to each other's languages in their head. */
function sitemapPlugin(): Plugin {
  const urls: string = locales.langs
    .flatMap((lang: Lang): string[] =>
      ['', ...PROJECT_IDS.map(projectPath)].map(
        (path: string): string => `<url><loc>${SITE_URL}/${lang}${path}</loc></url>`,
      ),
    )
    .join('');
  return {
    name: 'sitemap',
    apply: 'build',
    generateBundle(): void {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
      });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    vanillaExtractPlugin(),
    // Only the thumbnails: the full-size files are already compressed, and would grow.
    imagetools({ include: /\.(?:jpg|png)\?.*format=/ }),
    sitemapPlugin(),
    localeHtmlPlugin({
      locales,
      values: new Map([
        ['themeColor', tokens.color.pageBackground],
        ['rootElementId', ROOT_ELEMENT_ID],
        ['profileImage', PROFILE_IMAGE],
      ]),
    }),
  ],
  build: { sourcemap: true },
  test: {
    coverage: coverageGate({
      include: ['src/**/*.{ts,tsx}'],
      // Only files with no logic to test: styles, stories, constants and the composition root.
      exclude: ['src/**/*.css.ts', 'src/**/*.stories.tsx', 'src/styles/tokens.ts', 'src/main.tsx'],
    }),
    projects: createVitestProjects(),
  },
});
