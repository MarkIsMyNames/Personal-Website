import { LocaleSet } from '@markcom/i18n';
import de from './locales/de.json' with { type: 'json' };
import en from './locales/en.json' with { type: 'json' };
import es from './locales/es.json' with { type: 'json' };
import fr from './locales/fr.json' with { type: 'json' };
import ga from './locales/ga.json' with { type: 'json' };

/** Add a language: add its code to the type, import its JSON file and add it to the set. */
export type Lang = 'en' | 'fr' | 'de' | 'es' | 'ga';
export type Locale = typeof en;
export const locales: LocaleSet<Lang, Locale> = new LocaleSet({ en, fr, de, es, ga }, 'en');

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: Locale };
    strictKeyChecks: true;
  }
}
