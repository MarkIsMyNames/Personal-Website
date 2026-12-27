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

Each language and colour mode has its own address, such as `/en/light` or `/ga/dark`; `/` opens the browser's.

## Adding content

Everything is under `content` in `src/i18n/locales/en.json`, in the order the site shows it:

| To add      | Change in `en.json`                                                                                 |
| ----------- | --------------------------------------------------------------------------------------------------- |
| A skill     | A line in `skills` with its name and [react-icons](https://react-icons.github.io/react-icons/) icon |
| A project   | A block in `projects`                                                                               |
| A highlight | A line in the project's `highlights`                                                                |
| A tag       | Its name in the project's `tags`                                                                    |
| An image    | Its file name in the project's `images`, once it is in `src/images/`; the first is the thumbnail    |
| A link      | `"links": [{ "name": "Demo", "url": "https://…" }]` in the project                                  |

An icon the site hasn't used before also needs adding to `src/icons.ts`; the tests name it if it is missing.

The other languages show anything new in English until it is translated; for a new highlight, that is all of the project's highlights. To translate, add a project's text to `projects` in their file under the same name, and skills, tags and link names to `terms`. The words around the content, under `text`, must be in every language.

## Commands

| Command                      | What it does                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| `pre-commit install`         | Installs the hook that runs every check before each commit                                             |
| `pnpm start`                 | Runs the site at http://localhost:5173                                                                 |
| `pnpm build`                 | Checks the types and builds the site into `dist/`                                                      |
| `pnpm test`                  | Unit tests with coverage (Vitest)                                                                      |
| `pnpm test:e2e`              | Browser tests of the built site (Playwright)                                                           |
| `pnpm storybook`             | Runs Storybook at http://localhost:6006                                                                |
| `pnpm test:a11y`             | Accessibility check of every story, in light and dark (axe)                                            |
| `pnpm build-storybook`       | Builds Storybook, which the browser and screenshot tests need                                          |
| `pnpm test:visual`           | Compares every story with its picture in `visual/`, in light and dark (Playwright); matches only on CI |
| `pnpm lint`                  | Code and security rules (ESLint)                                                                       |
| `pnpm format`                | Formats every file (Prettier)                                                                          |
| `pnpm check:typescript-only` | Fails on JavaScript files                                                                              |
| `pnpm check:unused`          | Finds unused files, exports and packages (Knip)                                                        |
| `pnpm run audit`             | Dependency audit                                                                                       |

`pnpm exec playwright install chromium` downloads the browser the browser and accessibility tests need.
