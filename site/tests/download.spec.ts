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
  test(`${lang}: her kurulum GitHub Releases'e, App Store durumuna bağlanır`, async ({ page }, info) => {
    await page.goto(`/${lang}/`);
    const section = page.locator('#indir');
    for (const file of files) {
      await expect(section.locator(`a[href="https://github.com/kutluhangil/Perde-Releases/releases/latest/download/${file}"]`)).toHaveCount(1);
    }
    await expect(section.locator('.source')).toHaveCount(3);

    // Yayında değilken App Store bağlantı vermez; yayındaysa durum etiketi yerine bağlantı çıkar.
    const appStore = section.locator('[data-store="app-store"]');
    const live = await appStore.locator('a[href^="https://apps.apple.com/app/id"]').count();
    await expect(appStore.locator('.state')).toHaveCount(live ? 0 : 1);

    // Ziyaretçinin sistemi öne çıkar; telefonda hiçbir bilgisayar kartı öne çıkmaz.
    await expect(section.locator('.card[data-yours]')).toHaveCount(info.project.name === 'mobile' ? 0 : 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
