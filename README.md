# Personal Website

Mark Drohan's portfolio: his skills, projects and experience, in English, French, German, Spanish and Irish. It runs at https://markdrohan.vercel.app, which Vercel updates from `main`.

## Requirements

- Node.js 24 or later
- pnpm 12 or later
- pre-commit 4 or later and Semgrep, for the commit checks

## Quick start

```sh
git clone https://github.com/MarkIsMyNames/Personal-Website.git
cd Personal-Website
pnpm install
pnpm start
```

Each language has its own address, such as `/en` or `/ga`; `/` opens the browser's language.

## Adding content

The text is in `src/i18n/locales/`, one file for each language; everything else is in `src/content.ts`. The build fails and names the key if a language misses one.

| To add      | In every language file                        | In `src/content.ts`                           |
| ----------- | --------------------------------------------- | --------------------------------------------- |
| A highlight | A line under `highlights` of its `work` entry | Nothing                                       |
| An image    | Nothing                                       | Its path in `images`, once it is in `public/` |
| A tag       | A line under `tags`, if it is new             | Its name in the entry's `tags`                |
| A skill     | A line under `skills.names`                   | A line in `skills` with its icon              |
| An entry    | A block under `work`                          | A line in `WORK` with its images and tags     |

## Commands

| Command                      | What it does                                                              |
| ---------------------------- | ------------------------------------------------------------------------- |
| `pre-commit install`         | Installs the hook that runs every check before each commit                |
| `pnpm start`                 | Runs the site at http://localhost:5173                                    |
| `pnpm build`                 | Checks the types and builds the site into `dist/`                         |
| `pnpm test`                  | Unit tests with coverage (Vitest)                                         |
| `pnpm build-storybook`       | Builds Storybook, which the browser and screenshot tests need             |
| `pnpm test:e2e`              | Browser tests of the built site (Playwright)                              |
| `pnpm storybook`             | Runs Storybook at http://localhost:6006                                   |
| `pnpm test:a11y`             | Accessibility check of every story (axe)                                  |
| `pnpm test:visual`           | Compares every story with its screenshot in `visual/`; matches only on CI |
| `pnpm lint`                  | Code and security rules (ESLint)                                          |
| `pnpm format`                | Formats every file (Prettier)                                             |
| `pnpm check:typescript-only` | Fails on JavaScript files                                                 |
| `pnpm check:unused`          | Finds unused files, exports and packages (Knip)                           |
| `pnpm run audit`             | Dependency audit                                                          |

`pnpm exec playwright install chromium` downloads the browser the browser and accessibility tests need.
