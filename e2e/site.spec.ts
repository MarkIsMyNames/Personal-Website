import { testPageAccessibility } from '@markcom/web-config/page-accessibility';
import { expect, test, type Page } from '@playwright/test';
import { PROJECT_IDS } from '../src/content';
import { locales } from '../src/i18n/locales';
import en from '../src/i18n/locales/en.json' with { type: 'json' };
import fr from '../src/i18n/locales/fr.json' with { type: 'json' };

const { project, viewer, work } = en.text;
const { susquehanna, nasaSpaceApps } = en.content.projects;

const rows = (page: Page) => page.getByRole('heading', { level: 3 });
const searchField = (page: Page) => page.getByRole('searchbox', { name: work.search });
const filter = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

testPageAccessibility([
  ...locales.langs.map((lang) => `/${lang}`),
  ...PROJECT_IDS.map((id) => `/en/work/${id}`),
]);

test.describe('in dark mode', () => {
  test.use({ colorScheme: 'dark' });
  testPageAccessibility(['/en', '/en/work/nasaSpaceApps']);
});

test('the colours follow the device until the visitor switches, which a refresh keeps', async ({
  page,
}) => {
  const background = () =>
    page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/en');
  const light = await background();
  await page.emulateMedia({ colorScheme: 'dark' });
  const dark = await background();
  expect(dark).not.toBe(light);
  await page.getByRole('button', { name: en.text.profile.lightMode }).click();
  expect(await background()).toBe(light);
  await page.reload();
  await expect(page.getByRole('button', { name: en.text.profile.darkMode })).toBeVisible();
  expect(await background()).toBe(light);
});

test('text, title and description are in the language of the address', async ({ page }) => {
  await page.goto('/fr/work/intercom');
  await expect(page.getByRole('link', { name: fr.text.project.back })).toBeVisible();
  await expect(page).toHaveTitle(/Intercom/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    fr.content.projects.intercom.description,
  );
  await expect(page.locator('link[hreflang="ga"]')).toHaveAttribute(
    'href',
    /\/ga\/work\/intercom$/,
  );
});

test('the first Tab offers a way past the profile', async ({ page }) => {
  await page.goto('/en');
  await expect(rows(page).first()).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: en.text.common.skipToContent })).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('at least six projects are visible without scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/en');
  await expect(rows(page).nth(5)).toBeInViewport({ ratio: 1 });
});

test('Back undoes a filter, and a refresh keeps it', async ({ page }) => {
  await page.goto('/en');
  await filter(page, 'Hackathons').click();
  await expect(rows(page)).toHaveCount(4);
  await expect(page).toHaveURL(/group=Hackathons/);
  await page.reload();
  await expect(rows(page)).toHaveCount(4);
  await page.goBack();
  await expect(rows(page)).toHaveCount(PROJECT_IDS.length);
});

test('the search is kept when a project is opened and left with Back', async ({ page }) => {
  await page.goto('/en');
  await searchField(page).pressSequentially('susq');
  await expect(page).toHaveURL(/q=susq$/);
  await expect(rows(page)).toHaveCount(1);
  await page.getByRole('link', { name: susquehanna.title }).click();
  await expect(page.getByRole('link', { name: project.back })).toBeVisible();
  await page.goBack();
  await expect(searchField(page)).toHaveValue('susq');
  await expect(rows(page)).toHaveCount(1);
});

test('Back returns to the same place in the list', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto('/en');
  await rows(page).last().scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  expect(before).toBeGreaterThan(0);
  await rows(page).last().click();
  await expect(page.getByRole('link', { name: project.back })).toBeInViewport();
  await page.goBack();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before);
});

test('images open full screen in the clicked order', async ({ page }) => {
  await page.goto('/en/work/nasaSpaceApps');
  const open = page.getByRole('button', {
    name: project.viewImage
      .replace('{{index}}', '2')
      .replace('{{total}}', String(nasaSpaceApps.images.length)),
  });
  await open.click();
  const dialog = page.getByRole('dialog', {
    name: viewer.label.replace('{{title}}', nasaSpaceApps.title),
  });
  await expect(dialog.getByRole('group', { name: '2 of 3' })).toBeInViewport();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByRole('group', { name: '3 of 3' })).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('every image loads', async ({ page }) => {
  for (const path of ['/en', ...PROJECT_IDS.map((id) => `/en/work/${id}`)]) {
    await page.goto(path);
    await page.getByRole('main').locator('img').first().waitFor();
    for (const image of await page.locator('img').all()) {
      await expect(image).not.toHaveJSProperty('naturalWidth', 0);
    }
  }
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const path of ['/en', '/de', '/en/work/nasaSpaceApps']) {
    test(`${path} never scrolls sideways and its controls are large enough to tap`, async ({
      page,
    }) => {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
      for (const control of await page.locator('a, button, input').all()) {
        const box = await control.boundingBox();
        expect(box?.height ?? 44).toBeGreaterThanOrEqual(44);
      }
    });
  }

  test('the skills are below the work, and hidden on a project page', async ({ page }) => {
    await page.goto('/en');
    const skills = page.getByRole('heading', { name: en.text.profile.skills });
    const list = page.getByRole('main');
    const [skillsBox, listBox] = [await skills.boundingBox(), await list.boundingBox()];
    expect(skillsBox?.y).toBeGreaterThan((listBox?.y ?? 0) + (listBox?.height ?? 0) - 1);
    await rows(page).first().click();
    await expect(skills).toBeHidden();
  });
});
