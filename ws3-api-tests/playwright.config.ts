import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,            // run tests at the same time
  forbidOnly: !!process.env.CI,   // stops a leftover test.only in CI
  retries: 0,                     // never hide a flaky test
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'reports/api-tests.xml' }],  // for Xray later
  ],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
  },
});
