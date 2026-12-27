# Agents

- Adding skills, projects, highlights, tags or images: see "Adding content" in the README.
- Visual baselines in `visual/__snapshots__` come only from CI, because fonts differ between computers: `gh workflow run ci.yml --ref <branch> -f update-baselines=true`.
- `docs/` is not in git.
- Shared lint, test, i18n and workflow code lives in https://github.com/MarkIsMyNames/markcom; fix it there.
