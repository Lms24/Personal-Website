import { expect, test } from './fixtures.ts';

const SITE = 'https://www.stracke.tech';

const PAGES = [
  { path: '/', title: 'Lukas Stracke', og: 'home' },
  { path: '/work', title: 'Work · Lukas Stracke', og: 'work' },
  { path: '/talks', title: 'Talks · Lukas Stracke', og: 'talks' },
  { path: '/colophon', title: 'Colophon · Lukas Stracke', og: 'colophon' }
];

for (const p of PAGES) {
  test(`${p.path} has title, description, canonical and social tags`, async ({ page, request }) => {
    await page.goto(p.path);
    await expect(page).toHaveTitle(p.title);

    const head = page.locator('head');
    await expect(head.locator('meta[name="description"]')).toHaveCount(1);
    await expect(head.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new URL(p.path, SITE).href
    );
    await expect(head.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      `${SITE}/og/${p.og}.png`
    );

    // The image referenced by og:image exists and is a PNG
    const img = await request.get(`/og/${p.og}.png`);
    expect(img.ok()).toBe(true);
    expect(img.headers()['content-type']).toContain('image/png');
  });
}

test('home page has Person structured data', async ({ page }) => {
  await page.goto('/');
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(json ?? '{}');
  expect(data['@type']).toBe('Person');
  expect(data.sameAs).toContain('https://github.com/Lms24');
});

test('sitemap and robots.txt are served', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  for (const path of ['/', '/work', '/talks', '/colophon']) {
    expect(xml).toContain(`<loc>${new URL(path, SITE).href}</loc>`);
  }

  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

test('no third-party requests besides Sentry, fonts are self-hosted', async ({ page }) => {
  const thirdParty: string[] = [];
  page.on('request', (req) => {
    const { hostname } = new URL(req.url());
    if (hostname !== 'localhost' && !hostname.endsWith('.sentry.io')) thirdParty.push(req.url());
  });
  for (const path of ['/', '/work', '/talks', '/colophon']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
  }
  expect(thirdParty).toEqual([]);
  expect(await page.evaluate(() => document.fonts.check('16px "IBM Plex Sans"'))).toBe(true);
});
