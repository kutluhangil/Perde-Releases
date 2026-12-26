import { expect, test } from '@playwright/test';

test('hareketi azalt açıkken de afiş yelpazesi tam boy yerleşir', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Geniş yelpaze');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/tr/');
  await expect.poll(async () => (await page.locator('[data-fallback]').boundingBox())!.width).toBeGreaterThan(1000);
});
