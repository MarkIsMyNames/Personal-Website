import type { IconType } from 'react-icons';
import de from './i18n/locales/de.json' with { type: 'json' };
import en from './i18n/locales/en.json' with { type: 'json' };
import es from './i18n/locales/es.json' with { type: 'json' };
import fr from './i18n/locales/fr.json' with { type: 'json' };
import ga from './i18n/locales/ga.json' with { type: 'json' };
import type { Lang } from './i18n/locales';
import { iconNamed } from './icons.ts';

type Texts = Readonly<Record<string, string>>;

type ProjectText = Readonly<{
  title: string;
  role: string;
  description: string;
  highlights: readonly string[];
}>;

type EnglishContent = Readonly<{
  skills: readonly Readonly<{ name: string; iconName: string }>[];
  projects: Readonly<
    Record<string, ProjectText & Readonly<{ tags: readonly string[]; images: readonly string[] }>>
  >;
}>;

/** Whatever a translation leaves out shows in English. */
type Translation = Readonly<{
  projects: Readonly<Record<string, Partial<ProjectText>>>;
  /** Skills and tags, by their English name. */
  terms: Texts;
}>;

export type Skill = Readonly<{ name: string; Icon: IconType }>;

export type Project = Readonly<{
  id: string;
  title: string;
  role: string;
  description: string;
  highlights: readonly string[];
  tags: readonly string[];
  /** Paths, the first shown first. */
  images: readonly string[];
}>;

export type Content = Readonly<{ skills: readonly Skill[]; projects: readonly Project[] }>;

const NO_TRANSLATION: Translation = { projects: {}, terms: {} };

const TRANSLATIONS: Readonly<Record<Lang, Translation>> = {
  en: NO_TRANSLATION,
  fr: fr.content,
  de: de.content,
  es: es.content,
  ga: ga.content,
};

function valueOf<Value>(values: Readonly<Record<string, Value>>, key: string): Value | undefined {
  return new Map(Object.entries(values)).get(key);
}

export function translateContent(english: EnglishContent, translation: Translation): Content {
  function toTerm(name: string): string {
    return valueOf(translation.terms, name) ?? name;
  }

  return {
    skills: english.skills.map(({ name, iconName }: EnglishContent['skills'][number]): Skill => ({
      name: toTerm(name),
      Icon: iconNamed(iconName),
    })),
    projects: Object.entries(english.projects).map(
      ([id, project]: [string, EnglishContent['projects'][string]]): Project => {
        const text: Partial<ProjectText> = valueOf(translation.projects, id) ?? {};
        return {
          id,
          title: text.title ?? project.title,
          role: text.role ?? project.role,
          description: text.description ?? project.description,
          // Lists of different lengths can't be matched up, so a new highlight shows them all in English.
          highlights:
            text.highlights?.length === project.highlights.length ?
              text.highlights
            : project.highlights,
          tags: project.tags.map(toTerm),
          images: project.images.map(toPublicPath),
        };
      },
    ),
  };
}

export function contentIn(lang: string): Content {
  return translateContent(en.content, valueOf(TRANSLATIONS, lang) ?? NO_TRANSLATION);
}

function toPublicPath(file: string): string {
  return `/${file}`;
}

export const { profile }: Pick<typeof en.content, 'profile'> = en.content;
export const PROFILE_IMAGE: string = toPublicPath(profile.image);
