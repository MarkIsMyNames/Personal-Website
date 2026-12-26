# Agents

- Text goes in `src/i18n/locales/*.json`, in all five languages. Images, icons, links and the order of entries go in `src/content.ts`.
- New image: put the file in `public/` and use its path from there, such as `/NASA1.jpg`.
- Visual baselines in `visual/__snapshots__` come only from CI, because fonts differ between computers: `gh workflow run storybook-visual-update.yml --ref <branch>`.
- `docs/` is not in git.
- Shared lint, test, i18n and workflow code lives in https://github.com/MarkIsMyNames/markcom; fix it there.
