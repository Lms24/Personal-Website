import { defineConfig } from '@playwright/test';

const CI = !!process.env.CI;

export default defineConfig({
  testDir: 'tests',
  forbidOnly: CI,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  webServer: {
    command: 'yarn build && yarn preview',
    port: 4173,
    reuseExistingServer: !CI
  }
});
