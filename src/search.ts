import { deburr } from 'es-toolkit';
import MiniSearch from 'minisearch';
import type { Project, Term } from './content';

/** Keeps + and #, so C, C++ and C# are different words. */
const WORD_BREAK: RegExp = /[^\p{L}\p{M}\p{N}+#]+/u;
const LONGEST_EXACT_WORD: number = 3;
const LONGEST_ONE_TYPO_WORD: number = 5;
/** Two letters the wrong way round count as two typos. */
const SWAPPED_LETTERS: number = 2;

type SearchedText = Omit<Project, 'tags'> & Readonly<{ tags: readonly string[] }>;

export type Search = (query: string) => readonly Project[];

function allowedTypos(word: string): number {
  if (word.length <= LONGEST_EXACT_WORD) {
    return 0;
  }
  return word.length <= LONGEST_ONE_TYPO_WORD ? 1 : SWAPPED_LETTERS;
}

function toWords(text: string): string[] {
  return text.split(WORD_BREAK).filter(Boolean);
}

/** Finds the projects that have every word of a query, in the order given. */
export function createSearch(projects: readonly Project[]): Search {
  const index: MiniSearch = new MiniSearch({
    fields: ['title', 'role', 'description', 'highlights', 'tags'],
    tokenize: toWords,
    processTerm: (term: string): string => deburr(term).toLowerCase(),
    searchOptions: {
      combineWith: 'AND',
      prefix: true,
      fuzzy: allowedTypos,
    },
  });
  index.addAll(
    projects.map((project: Project): SearchedText => ({
      ...project,
      tags: project.tags.map(({ name }: Term): string => name),
    })),
  );

  return (query: string): readonly Project[] => {
    if (toWords(query).length === 0) {
      return projects;
    }
    const found: ReadonlySet<unknown> = new Set(
      index.search(query).map(({ id }: { id: unknown }): unknown => id),
    );
    return projects.filter(({ id }: Project): boolean => found.has(id));
  };
}
