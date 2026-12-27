import { translateContent } from './content';

const english = {
  skills: [{ name: 'Databases', iconName: 'FaDatabase' }],
  projects: {
    robot: {
      title: 'Robot',
      role: 'Lead',
      description: 'Built a robot',
      highlights: ['Won', 'Learnt'],
      tags: ['Robotics', 'Python'],
      images: ['robot.jpg'],
      links: [{ name: 'Demo', url: 'https://example.com' }],
    },
  },
};

describe('translateContent', () => {
  it('uses the translation and shows English for whatever it leaves out', () => {
    const { skills, projects } = translateContent(english, {
      projects: { robot: { title: 'Roboter', highlights: ['Gewonnen', 'Gelernt'] } },
      terms: { Databases: 'Datenbanken', Robotics: 'Robotik', Demo: 'Vorführung' },
    });
    expect(skills.map(({ name }) => name)).toEqual(['Datenbanken']);
    expect(projects).toEqual([
      {
        id: 'robot',
        title: 'Roboter',
        role: 'Lead',
        description: 'Built a robot',
        highlights: ['Gewonnen', 'Gelernt'],
        tags: ['Robotik', 'Python'],
        images: ['robot.jpg'],
        links: [{ name: 'Vorführung', url: 'https://example.com' }],
      },
    ]);
  });

  it('shows every highlight in English when the translation has fewer or more', () => {
    const { projects } = translateContent(english, {
      projects: { robot: { highlights: ['Gewonnen'] } },
      terms: {},
    });
    expect(projects.map(({ highlights }) => highlights)).toEqual([['Won', 'Learnt']]);
  });

  it('rejects an icon the site does not have', () => {
    const skills = [{ name: 'Rust', iconName: 'FaUnknown' }];
    expect(() => translateContent({ ...english, skills }, { projects: {}, terms: {} })).toThrow(
      Error,
    );
  });

  it('shows a project no translation mentions', () => {
    const { projects } = translateContent(english, { projects: {}, terms: {} });
    expect(projects.map(({ title }) => title)).toEqual(['Robot']);
  });
});
