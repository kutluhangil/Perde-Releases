import { expect, test } from '@playwright/test';

// Uygulamanın Ayarlar › Hakkında bağlantıları ve App Store kaydı bu adresleri kullanır.
const pages = [
  { path: '/tr/gizlilik/', other: '/en/privacy/', heading: 'Filmlerin sende kalır.' },
  { path: '/en/privacy/', other: '/tr/gizlilik/', heading: 'Your films stay with you.' },
  { path: '/tr/destek/', other: '/en/support/', heading: 'Bir şey mi takıldı?' },
  { path: '/en/support/', other: '/tr/destek/', heading: 'Something stuck?' },
];

for (const { path, other, heading } of pages) {
  test(`${path} açılır, taşmaz ve öbür dile bağlanır`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

    await page.goto(path);
    await expect(page.locator('h1')).toHaveText(heading);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://perde.kutluhangil.dev${path}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    await page.locator('[data-lang-switch]').click();
    await expect(page).toHaveURL(new RegExp(`${other}$`));
    expect(errors).toEqual([]);
  });
}

test('ana sayfanın altından gizlilik ve desteğe gidilir', async ({ page }) => {
  await page.goto('/tr/');
  await expect(page.locator('footer a[href="/tr/gizlilik/"]')).toBeVisible();
  await page.locator('footer a[href="/tr/destek/"]').click();
  await expect(page.locator('h1')).toHaveText('Bir şey mi takıldı?');
  await page.locator('footer .links a').first().click();
  await expect(page).toHaveURL(/\/tr\/#indir$/);
});

test('destek sayfasında e-posta adresi var', async ({ page }) => {
  for (const path of ['/tr/destek/', '/en/support/']) {
    await page.goto(path);
    await expect(page.locator('main a[href^="mailto:"]')).toBeVisible();
  }
});
