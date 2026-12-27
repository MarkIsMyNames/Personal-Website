import * as fc from 'fast-check';
import { contentIn } from './content';
import { createSearch } from './search';

function idsFor(query: string, lang = 'en') {
  return createSearch(contentIn(lang).projects)(query).map(({ id }) => id);
}

const everyId = idsFor('');

describe('createSearch', () => {
  it.each([
    ['the beginning of a word', 'susq'],
    ['a word with two letters swapped', 'susqeuhanna'],
    ['words from different fields', 'intern low-latency'],
    ['capitals', 'SUSQUEHANNA'],
  ])('finds a project by %s', (_name, query) => {
    expect(idsFor(query)).toEqual(['susquehanna']);
  });

  it('finds words written without their accents', () => {
    expect(idsFor('ingenierie', 'fr')).toContain('susquehanna');
  });

  it('treats C++ and C# as different words', () => {
    const projects = contentIn('en').projects.slice(0, 2);
    const [cpp, cSharp] = projects.map((project, index) => ({
      ...project,
      description: '',
      tags: [index === 0 ? 'C++' : 'C#'].map((name) => ({ id: name, name })),
    }));
    assert(cpp && cSharp);
    const search = createSearch([cpp, cSharp]);
    expect(search('c++')).toEqual([cpp]);
    expect(search('C#')).toEqual([cSharp]);
  });

  it('shows everything while only punctuation is typed', () => {
    expect(idsFor(' - ')).toEqual(everyId);
  });

  it('finds nothing when one word is missing', () => {
    expect(idsFor('susquehanna zebra')).toEqual([]);
  });

  it('keeps the order of the projects, whatever is typed', async () => {
    await fc.assert(
      fc.property(fc.string(), (query) => {
        const found = idsFor(query);
        expect(found).toEqual(everyId.filter((id) => found.includes(id)));
      }),
    );
  });
});
