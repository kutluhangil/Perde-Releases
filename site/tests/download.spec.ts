import { expect, test } from '@playwright/test';

const files = [
  'Perde-macOS-arm64.dmg',
  'Perde-Windows-arm64-setup.exe',
  'Perde-Linux-x86_64.AppImage',
  'Perde-Linux-aarch64.AppImage',
  'perde_amd64.deb',
  'perde_arm64.deb',
  'SHA256SUMS.txt',
];

for (const lang of ['tr', 'en']) {
  test(`${lang}: her kurulum GitHub Releases'e, mağazalar durumuna bağlanır`, async ({ page }, info) => {
    await page.goto(`/${lang}/`);
    const section = page.locator('#indir');
    for (const file of files) {
      await expect(section.locator(`a[href="https://github.com/kutluhangil/Perde-Releases/releases/latest/download/${file}"]`)).toHaveCount(1);
    }
    await expect(section.locator('.source')).toHaveCount(3);

    // Yayında olmayan mağaza bağlantı vermez; yayındaysa durum etiketi yerine bağlantı çıkar.
    const appStore = section.locator('[data-store="app-store"]');
    const live = await appStore.locator('a[href^="https://apps.apple.com/app/id"]').count();
    await expect(appStore.locator('.state')).toHaveCount(live ? 0 : 1);
    const android = section.locator('[data-store="android"]');
    await expect(android.locator('.state')).toBeVisible();
    await expect(android.locator('a')).toHaveCount(0);

    // Telefonda (Android) bilgisayar kartı değil Android kartı öne çıkar.
    if (info.project.name === 'mobile') {
      await expect(android).toHaveAttribute('data-yours', '');
      await expect(section.locator('.card[data-yours]')).toHaveCount(0);
    } else {
      await expect(section.locator('.card[data-yours]')).toHaveCount(1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
