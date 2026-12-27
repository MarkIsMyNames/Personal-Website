import { localeHtmlPlugin } from '@markcom/i18n/vite';
import { coverageGate } from '@markcom/web-config/vitest';
import { createVitestProjects } from '@markcom/web-config/vitest-projects';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import type { ConfigEnv, UserConfig } from 'vite';
import sitemap from 'vite-plugin-sitemap';
import { defineConfig } from 'vitest/config';
import { mainPagePath, projectPath, ROOT_ELEMENT_ID, SITE_URL } from './src/config.ts';
import { PROFILE_IMAGE, PROJECT_IDS } from './src/content.ts';
import { locales, type Lang } from './src/i18n/locales.ts';
import { tokens } from './src/styles/tokens.ts';

/** Every page in every language, for the sitemap. */
const PAGE_PATHS: string[] = locales.langs.flatMap((lang: Lang): string[] =>
  ['', ...PROJECT_IDS.map(projectPath)].map((path: string): string => mainPagePath(lang, path)),
);

export default defineConfig({
  plugins: [
    react(),
    vanillaExtractPlugin(),
    // Only the thumbnails: the full-size files are already compressed, and would grow.
    imagetools({ include: /\.(?:jpg|png)\?.*format=/ }),
    {
      ...sitemap({
        hostname: SITE_URL,
        dynamicRoutes: PAGE_PATHS,
        exclude: ['/'],
        generateRobotsTxt: false,
      }),
      // It writes into dist whatever is being built, so keep it out of Storybook, the only build with its own folder.
      apply: ({ build }: UserConfig, { command }: ConfigEnv): boolean =>
        command === 'build' && build?.outDir === undefined,
    },
    localeHtmlPlugin({
      locales,
      values: new Map([
        ['themeColor', tokens.color.accent],
        ['rootElementId', ROOT_ELEMENT_ID],
        ['profileImage', PROFILE_IMAGE],
      ]),
    }),
  ],
  build: {
    sourcemap: true,
    // The first browsers with light-dark(); for older ones Vite rewrites it in a way that ignores the address.
    cssTarget: ['chrome123', 'firefox120', 'safari17.5'],
  },
  test: {
    coverage: coverageGate({
      include: ['src/**/*.{ts,tsx}'],
      // Only files with no logic to test: styles, stories, constants and the composition root.
      exclude: ['src/**/*.css.ts', 'src/**/*.stories.tsx', 'src/styles/tokens.ts', 'src/main.tsx'],
    }),
    projects: createVitestProjects(),
  },
});
