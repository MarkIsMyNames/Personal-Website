import type { IconType } from 'react-icons';
import en from './i18n/locales/en.json' with { type: 'json' };
import { translations } from './i18n/locales.ts';
import { iconNamed } from './icons.ts';

type Link = { name: string; url: string };
type ProjectText = { title: string; role: string; description: string; highlights: string[] };

/** Images are files in `src/images/`; the first is also the thumbnail. */
type EnglishProject = ProjectText & { tags: string[]; images: string[]; links?: Link[] };
type EnglishContent = {
  skills: { name: string; iconName: string }[];
  projects: Record<string, EnglishProject>;
};

/** Whatever a translation leaves out shows in English; terms are skills, tags and link names. */
export type Translation = {
  projects: Record<string, Partial<ProjectText>>;
  terms: Record<string, string>;
};

export type Skill = { name: string; Icon: IconType };
export type Project = EnglishProject & { id: string; links: Link[] };
export type Content = { skills: Skill[]; projects: Project[] };

export function translateContent(english: EnglishContent, translation: Translation): Content {
  const terms: Map<string, string> = new Map(Object.entries(translation.terms));
  const texts: Map<string, Partial<ProjectText>> = new Map(Object.entries(translation.projects));

  function toTerm(name: string): string {
    return terms.get(name) ?? name;
  }

  function toProject([id, project]: [string, EnglishProject]): Project {
    const translated: EnglishProject = { ...project, ...texts.get(id) };
    return {
      ...translated,
      id,
      // Lists of different lengths can't be matched up, so a new highlight shows them all in English.
      highlights:
        translated.highlights.length === project.highlights.length ?
          translated.highlights
        : project.highlights,
      tags: project.tags.map(toTerm),
      links: (project.links ?? []).map((link: Link): Link => ({
        ...link,
        name: toTerm(link.name),
      })),
    };
  }

  return {
    skills: english.skills.map(({ name, iconName }: { name: string; iconName: string }): Skill => ({
      name: toTerm(name),
      Icon: iconNamed(iconName),
    })),
    projects: Object.entries(english.projects).map(toProject),
  };
}

export function contentIn(lang: string): Content {
  return translateContent(en.content, translations.get(lang) ?? { projects: {}, terms: {} });
}

export const { profile }: Pick<typeof en.content, 'profile'> = en.content;
export const PROFILE_IMAGE: string = `/${profile.image}`;
export const PROJECT_IDS: string[] = Object.keys(en.content.projects);
