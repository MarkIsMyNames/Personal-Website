import { render, screen } from '@testing-library/react';
import { createHead, UnheadProvider } from '@unhead/react/client';
import en from '../../i18n/locales/en.json' with { type: 'json' };
import { Home } from './Home';

describe('Home', () => {
  it('shows every project and skill, in the order of en.json', () => {
    render(
      <UnheadProvider value={createHead()}>
        <Home />
      </UnheadProvider>,
    );
    const { projects, skills } = en.content;
    expect(
      screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(Object.values(projects).map(({ title }) => title));
    for (const { name } of skills) {
      expect(screen.getAllByText(name)).not.toHaveLength(0);
    }
  });
});
