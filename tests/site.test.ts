import { expect, test } from './fixtures.ts';

test('home page shows name and main sections', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lukas Stracke');
  for (const label of ['Experience', 'Education', 'Recent talks', 'Writing']) {
    await expect(page.getByRole('heading', { level: 2, name: label })).toBeVisible();
  }
});

test('main navigation reaches every page', async ({ page }) => {
  await page.goto('/');
  for (const [name, heading] of [
    ['Work', 'Work'],
    ['Talks', 'Talks'],
    ['About', 'Lukas Stracke']
  ]) {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
  }
});

test('theme toggle switches and remembers the theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const root = page.locator('html');
  await expect(root).not.toHaveAttribute('data-theme');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');

  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'dark');

  // Going back to the OS theme clears the stored choice
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(root).not.toHaveAttribute('data-theme');
});

test('Sentry runs in the browser and sends pageload spans', async ({ page, sentryEnvelopes }) => {
  await page.goto('/');
  // SDK v11 streams spans ("span" items) instead of sending one transaction event
  await expect
    .poll(
      () =>
        sentryEnvelopes.some((e) => e.includes('"type":"span"') && e.includes('"transaction":"/"')),
      {
        timeout: 15_000
      }
    )
    .toBe(true);
});

test('navigation between pages happens client-side', async ({ page }) => {
  await page.goto('/');
  // Marker on window survives client-side navigation, but not a full page load
  await page.evaluate(() => ((window as unknown as { __marker: boolean }).__marker = true));
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Work' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Work');
  expect(await page.evaluate(() => (window as unknown as { __marker?: boolean }).__marker)).toBe(
    true
  );
});

test('colophon is linked from the footer and shows live Web Vitals', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('navigation', { name: 'Site' })
    .getByRole('link', { name: 'Colophon' })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Colophon');

  const vitals = page.getByTestId('web-vitals');
  await expect(vitals.locator('[data-metric="TTFB"] .value')).toHaveText(/\d+ ms/);
  await expect(vitals.locator('[data-metric="FCP"] .value')).toHaveText(/\d+ ms/);
  await expect(vitals.locator('[data-metric="CLS"] .value')).toHaveText(/\d\.\d{3}/);
});

test('images are served in modern formats', async ({ page }) => {
  const formats = new Set<string>();
  page.on('response', (res) => {
    const type = res.headers()['content-type'] ?? '';
    if (type.startsWith('image/')) formats.add(type);
  });
  await page.goto('/talks');
  await page.waitForLoadState('networkidle');
  expect([...formats].some((t) => t === 'image/avif' || t === 'image/webp')).toBe(true);
});
