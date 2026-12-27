import '@fontsource-variable/schibsted-grotesk';
import '../src/styles/global.css';
import { DOCS_RENDERED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import type { Decorator, Preview } from '@storybook/react-vite';
import type { i18n as I18next } from 'i18next';
import type { ReactElement } from 'react';
import { I18nextProvider } from 'react-i18next';
import { createI18n } from '@markcom/i18n/i18next';
import { locales } from '../src/i18n/locales';

/** Stories render real en.json text, so accessibility and visual checks see what users see. */
const i18n: I18next = await createI18n(locales);

export default {
  // Vitest never announces a rendered story, which is what the hover add-on waits for.
  beforeEach: (): void => {
    addons.getChannel().emit(DOCS_RENDERED);
  },
  decorators: [
    (Story: Parameters<Decorator>[0]): ReactElement => (
      <I18nextProvider i18n={i18n}>
        <Story />
      </I18nextProvider>
    ),
  ],
  parameters: {
    a11y: { test: 'error' },
    pseudo: { rootSelector: 'body' },
    layout: 'fullscreen',
  },
} satisfies Preview;
