import type { IconType } from 'react-icons';
import en from './i18n/locales/en.json' with { type: 'json' };
import { translations } from './i18n/locales.ts';
import { iconNamed } from './icons.ts';

type Texts = Readonly<Record<string, string>>;

type ProjectText = Readonly<{
  title: string;
  role: string;
  description: string;
  highlights: readonly string[];
}>;

type EnglishProject = ProjectText &
  Readonly<{
    group: string;
    tags: readonly string[];
    /** Files in `src/images/`; the first is also the thumbnail. */
    images: readonly string[];
    links?: readonly Link[];
  }>;

type EnglishContent = Readonly<{
  skills: readonly Readonly<{ name: string; iconName: string }>[];
  projects: Readonly<Record<string, EnglishProject>>;
}>;

/** Whatever a translation leaves out shows in English. */
type Translation = Readonly<{
  projects: Readonly<Record<string, Partial<ProjectText>>>;
  /** Skills, tags, groups and link names, by their English name. */
  terms: Texts;
}>;

type Link = Readonly<{ name: string; url: string }>;

/** The id is the English name, so addresses stay the same in every language. */
export type Group = Readonly<{ id: string; name: string }>;

export type Skill = Readonly<{ name: string; Icon: IconType }>;

export type Project = Readonly<{
  id: string;
  title: string;
  role: string;
  description: string;
  highlights: readonly string[];
  group: Group;
  tags: readonly string[];
  images: readonly string[];
  links: readonly Link[];
}>;

export type Content = Readonly<{ skills: readonly Skill[]; projects: readonly Project[] }>;

const NO_TRANSLATION: Translation = { projects: {}, terms: {} };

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
      ([id, project]: [string, EnglishProject]): Project => {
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
          group: { id: project.group, name: toTerm(project.group) },
          tags: project.tags.map(toTerm),
          images: project.images,
          links: (project.links ?? []).map(({ name, url }: Link): Link => ({
            name: toTerm(name),
            url,
          })),
        };
      },
    ),
  };
}

export function contentIn(lang: string): Content {
  return translateContent(
    en.content,
    valueOf<Readonly<{ content: Translation }>>(translations, lang)?.content ?? NO_TRANSLATION,
  );
}

export const { profile }: Pick<typeof en.content, 'profile'> = en.content;
export const PROFILE_IMAGE: string = `/${profile.image}`;
export const PROJECT_IDS: readonly string[] = Object.keys(en.content.projects);
