import { test as base } from '@playwright/test';

/**
 * Every test runs against the production build, which has Sentry enabled.
 * Intercept all requests to Sentry's ingest so test runs never show up in the
 * real project, and expose the intercepted envelopes for assertions.
 */
export const test = base.extend<{ sentryEnvelopes: string[] }>({
  sentryEnvelopes: [
    async ({ page }, use) => {
      const envelopes: string[] = [];
      await page.route(/\.ingest\.(\w+\.)?sentry\.io\//, (route) => {
        envelopes.push(route.request().postData() ?? '');
        return route.fulfill({ status: 200, body: '{}' });
      });
      await use(envelopes);
    },
    { auto: true }
  ]
});

export { expect } from '@playwright/test';
