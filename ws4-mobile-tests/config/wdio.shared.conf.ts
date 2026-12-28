import type { Options } from '@wdio/types';

// Settings shared by the Android and iOS configs, so the two platforms stay in step.
export const shared: Partial<WebdriverIO.Config> = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',

  // One test at a time: an emulator cannot sensibly run several in parallel.
  maxInstances: 1,

  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: 90000 },

  // Spec for the console; JUnit for CI and Xray.
  reporters: [
    'spec',
    ['junit', { outputDir: './reports/junit', outputFileFormat: (o) => `results-${o.cid}.xml` }],
  ],

  // WebdriverIO starts its own Appium server, so there is nothing to start by hand.
  services: [['appium', { args: { address: '127.0.0.1', port: 4723 }, logPath: './reports' }]],
  port: 4723,

  logLevel: 'info',
  waitforTimeout: 30000,     
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  specFileRetries: 1,          // re-run a spec file once if it fails (absorbs CI flakiness)
  specFileRetriesDeferred: true,

  before: async function () {
    try {
      await driver.updateSettings({ waitForIdleTimeout: 0 });
    } catch (e) {}
  },
  // A screenshot on every failure, saved as evidence.
  afterTest: async function (_test, _ctx, { passed }) {
    if (!passed) {
      await (await import('node:fs')).promises.mkdir('./reports/screenshots', { recursive: true });
      await browser.saveScreenshot(`./reports/screenshots/FAIL-${Date.now()}.png`);
    }
  },

};
