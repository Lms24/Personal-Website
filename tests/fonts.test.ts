import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';

/*
 * The fallback fonts in app.css are scaled to IBM Plex's metrics, so the
 * layout shouldn't move when Plex finishes loading (font swap is the main
 * source of layout shift on this site). Compare where each section starts
 * with the web fonts blocked against with them loaded.
 */

const PAGES = ['/', '/work', '/talks', '/colophon'];

async function sectionTops(page: Page) {
  // Wait for hydration: the colophon's Web Vitals widget only fills in (and
  // changes height) once the app JS has run.
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => {
    const vitals = document.querySelector('[data-testid="web-vitals"]');
    return !vitals || !!vitals.querySelector('.note');
  });
  await page.evaluate(() => document.fonts.ready);
  return page.evaluate(() =>
    [...document.querySelectorAll('main section, main h1, .talk')].map((el) =>
      Math.round(el.getBoundingClientRect().top + window.scrollY)
    )
  );
}

for (const path of PAGES) {
  test(`${path}: swapping in the web fonts barely moves the layout`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 412, height: 900 } });
    // New context, so the fixture's Sentry interception doesn't apply here
    await ctx.route(/\.ingest\.(\w+\.)?sentry\.io\//, (r) =>
      r.fulfill({ status: 200, body: '{}' })
    );

    const fallback = await ctx.newPage();
    await fallback.route(/\.woff2?$/, (route) => route.abort());
    await fallback.goto(path);
    const before = await sectionTops(fallback);

    const loaded = await ctx.newPage();
    await loaded.goto(path);
    const after = await sectionTops(loaded);

    expect(after.length).toBe(before.length);
    const drift = Math.max(...before.map((y, i) => Math.abs(y - after[i])));
    // The overrides match average glyph widths, so a paragraph can still
    // break one line differently: allow at most one line (16px * 1.6).
    expect(drift).toBeLessThanOrEqual(26);

    await ctx.close();
  });
}
