import { expect } from '@wdio/globals';

// A locator-free smoke test: proves the app and the whole Appium pipeline work,
// before any screen-specific tests. It never breaks on a renamed button.
describe('App smoke', () => {
  const APP_PACKAGE = 'com.saucelabs.mydemoapp.android';

  it('launches the My Demo App on the device', async () => {
    await driver.waitUntil(
      async () => (await driver.getCurrentPackage()) === APP_PACKAGE,
      { timeout: 20000, timeoutMsg: 'The app did not come to the foreground in 20s' },
    );
    expect(await driver.getCurrentPackage()).toBe(APP_PACKAGE);
  });

  it('shows an active screen (activity) from the app', async () => {
    const activity = await driver.getCurrentActivity();
    expect(activity).not.toBe('');
  });
});
