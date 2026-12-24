import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// Turns the .feature files into tests that Playwright can run.
const gherkinTests = defineBddConfig({
  features: 'features/**/*.feature',
  steps: 'steps/**/*.ts',
});

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,            // run tests at the same time
  forbidOnly: !!process.env.CI,   // stops a leftover test.only in CI
  retries: 0,                     // never hide a flaky test
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'reports/junit.xml' }],  // for Xray later
  ],
  timeout: 60_000,
expect: { timeout: 15_000 },
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    // Normal tests, from the tests folder
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },

    // Gherkin scenarios, from the features folder
    { name: 'chromium-gherkin', testDir: gherkinTests, use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox-gherkin', testDir: gherkinTests, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit-gherkin', testDir: gherkinTests, use: { ...devices['Desktop Safari'] } },
  ],
});
