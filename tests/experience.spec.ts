import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://site.invalid/**', (route) => {
    const path = new URL(route.request().url()).pathname.replace(/\/$/, '/index.html');
    return route.fulfill({ path: `.temp/experience/dist${path}` });
  });
});

for (const language of ['en', 'ja']) {
  const url = `https://site.invalid/${language}/experience/`;
  const other = language === 'en' ? 'ja' : 'en';
  const title = language === 'en' ? 'Experience' : '職歴';

  test.describe(() => {
    test.use({ javaScriptEnabled: false });
    test(`${language} static history and metadata without JavaScript`, async ({ page }) => {
      await page.goto(`https://site.invalid/${language}/`);
      await page.getByRole('link', { name: title }).click();
      await expect(page).toHaveURL(url);
      await expect(page).toHaveTitle(`${title} | Chad Grover`);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', url);
      await expect(page.locator(`link[hreflang=${other}]`)).toHaveAttribute('href', `https://site.invalid/${other}/experience/`);
      await expect(page.locator('article:visible')).toHaveCount(4);
      await expect(page.locator('h2').first()).toHaveText(/B$/);
      await expect(page.locator('h3').first()).toHaveText(/B$/);
      await expect(page.locator('h2 + span')).toHaveText(/2020.*(Present|現在)/);
      await expect(page.locator('article a')).toHaveAttribute('href', 'https://example.org/product');
      await expect(page.locator('h2 a')).toHaveAttribute('href', 'https://example.org/');
      await expect(page.locator('article .tags span:visible')).toHaveCount(14);
      await expect(page.locator('#filters')).toBeHidden();
    });
  });
  for (const width of [320, 1280]) {
    test(`${language} filters at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(url);
      const role = await page.locator('h3').first().boundingBox();
      const work = await page.locator('article').first().boundingBox();
      if (width === 320) {
        expect(work!.y).toBeGreaterThan(role!.y + role!.height);
        expect(work!.x).toBe(role!.x);
      } else {
        expect(work!.x).toBeGreaterThan(role!.x + role!.width);
        expect(work!.y).toBe(role!.y);
      }
      const summary = page.locator('summary');
      await summary.press('Enter');
      const search = page.getByRole('searchbox');
      await search.fill('vue');
      await expect(page.getByRole('checkbox')).toHaveCount(1);
      await search.fill('');
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      await page.getByRole('checkbox', { name: 'CSS' }).press('Space');
      await expect(page.locator('#results')).toContainText('2');
      await summary.press('Enter');
      await page.locator('article').getByRole('button', { name: 'C++' }).click();
      await expect(page.locator('article:visible')).toHaveCount(1);
      await expect(page.locator('h3:visible')).toHaveCount(1);
      await expect(page.locator('h2:visible')).toHaveCount(1);
      await page.locator(`nav a[lang=${other}]`).click();
      expect(new URL(page.url()).searchParams.getAll('tech')).toEqual(['CSS', 'C++']);
      await expect(page.locator('html')).toHaveAttribute('lang', other);
      await page.reload();
      await expect(page.locator('article:visible')).toHaveCount(1);
      await summary.click();
      await page.getByRole('checkbox', { name: 'Vue' }).check();
      await expect(page.locator('article:visible')).toHaveCount(0);
      await expect(page.locator('#empty')).toBeVisible();
      await page.emulateMedia({ media: 'print' });
      await expect(page.locator('article:visible')).toHaveCount(4);
      await expect(page.locator('#filters')).toBeHidden();
      await page.emulateMedia({ media: 'screen' });
      await page.locator('#filters button[value=Vue]').click();
      await expect(summary).toBeFocused();
      await expect(page.locator('article:visible')).toHaveCount(1);
      await page.locator('#clear').click();
      await expect(summary).toBeFocused();
      await expect(page.locator('article:visible')).toHaveCount(4);
      expect(new URL(page.url()).search).toBe('');
    });
  }
}
