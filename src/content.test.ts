import { translateContent } from './content';

const english = {
  skills: [{ name: 'Databases', icon: 'FaDatabase' }],
  projects: {
    robot: {
      title: 'Robot',
      role: 'Lead',
      description: 'Built a robot',
      highlights: { won: 'Won', learnt: 'Learnt' },
      tags: ['Robotics', 'Python'],
      images: ['robot.jpg'],
    },
  },
};

describe('translateContent', () => {
  it('uses the translation and shows English for whatever it leaves out', () => {
    const { skills, projects } = translateContent(english, {
      projects: { robot: { title: 'Roboter', highlights: { won: 'Gewonnen' } } },
      terms: { Databases: 'Datenbanken', Robotics: 'Robotik' },
    });
    expect(skills.map(({ name }) => name)).toEqual(['Datenbanken']);
    expect(projects).toEqual([
      {
        id: 'robot',
        title: 'Roboter',
        role: 'Lead',
        description: 'Built a robot',
        highlights: ['Gewonnen', 'Learnt'],
        tags: ['Robotik', 'Python'],
        images: ['/robot.jpg'],
      },
    ]);
  });

  it('shows a project no translation mentions', () => {
    const { projects } = translateContent(english, { projects: {}, terms: {} });
    expect(projects.map(({ title }) => title)).toEqual(['Robot']);
  });
});
