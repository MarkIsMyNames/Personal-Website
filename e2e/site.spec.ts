import { testPageAccessibility } from '@markcom/web-config/page-accessibility';
import { expect, test, type Page } from '@playwright/test';
import { locales } from '../src/i18n/locales';
import en from '../src/i18n/locales/en.json' with { type: 'json' };
import fr from '../src/i18n/locales/fr.json' with { type: 'json' };

const { imageModal, navigation } = en.text;

const bar = (page: Page) => page.getByRole('navigation', { name: navigation.ariaLabels.nav });
const dialog = (page: Page) => page.getByRole('dialog', { name: imageModal.ariaLabels.modal });
const shownImage = (page: Page) => dialog(page).getByRole('img');
const nasaImage = (page: Page, position: number) =>
  page.getByRole('button', {
    name: en.text.projects.ariaLabels.viewImage
      .replace('{{index}}', String(position))
      .replace('{{title}}', en.content.projects.nasaSpaceApps.title),
  });

testPageAccessibility(locales.langs.map((lang) => `/${lang}`));

test('the text and description are in the language of the address', async ({ page }) => {
  await page.goto('/fr');
  await expect(page.getByRole('heading', { name: fr.text.skills.sectionTitle })).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    fr.text.profile.bio,
  );
});

test("an unknown page opens its language's front page", async ({ page }) => {
  await page.goto('/de/unknown/page');
  await expect(page).toHaveURL('/de');
});

test('the head links to every language', async ({ page }) => {
  await page.goto('/en');
  const links = page.locator('link[rel="alternate"]');
  await expect(links).toHaveCount(locales.langs.length + 1);
  for (const lang of [...locales.langs, 'x-default']) {
    await expect(page.locator(`link[hreflang="${lang}"]`)).toHaveCount(1);
  }
});

test('every image loads', async ({ page }) => {
  await page.goto('/en');
  for (const image of await page.getByRole('img').all()) {
    await expect(image).not.toHaveJSProperty('naturalWidth', 0);
  }
});

test.describe('navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en');
  });

  test('the bar hides on scrolling down and shows again on scrolling up', async ({ page }) => {
    await expect(bar(page)).toBeInViewport();
    await page.mouse.wheel(0, 1500);
    await expect(bar(page)).not.toBeInViewport();
    await page.mouse.wheel(0, -300);
    await expect(bar(page)).toBeInViewport();
  });

  for (const [section, label] of [
    ['skills', navigation.sections.skills],
    ['projects', navigation.sections.projects],
    ['contact', navigation.sections.contact],
  ] as const) {
    test(`the ${section} link scrolls to its section`, async ({ page }) => {
      await bar(page).getByText(label, { exact: true }).click();
      await expect(page.locator(`#${section}`)).toBeInViewport({ ratio: 0.05 });
    });
  }

  test('the brand scrolls back to the top', async ({ page }) => {
    await bar(page).getByText(navigation.sections.contact, { exact: true }).click();
    await expect(page.locator('#contact')).toBeInViewport({ ratio: 0.5 });
    await bar(page).getByText(en.text.profile.name).click();
    await expect(page.getByRole('heading', { name: en.text.profile.name })).toBeInViewport();
  });
});

test('the arrow keys still work after a button disappears at the last image', async ({ page }) => {
  await page.goto('/en');
  await nasaImage(page, 2).click();
  await page.getByRole('button', { name: imageModal.ariaLabels.next }).click();
  await expect(shownImage(page)).toHaveAttribute('src', '/NASA3.jpg');
  await page.keyboard.press('ArrowLeft');
  await expect(shownImage(page)).toHaveAttribute('src', '/NASA2.jpg');
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/en');
  });

  test('the bar shows only the links', async ({ page }) => {
    await expect(bar(page)).toBeVisible();
    await expect(bar(page).getByText(en.text.profile.name)).toBeHidden();
  });

  test('the page itself never scrolls sideways', async ({ page }) => {
    await expect(nasaImage(page, 3)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });

  test('the contact links are large enough to tap', async ({ page }) => {
    for (const link of await page.locator('#contact').getByRole('link').all()) {
      const box = await link.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
  });
});
