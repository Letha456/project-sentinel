import { shared } from './wdio.shared.conf.js';

// iOS run. Kept so the page-object layer is genuinely shared across platforms,
// as the brief asks. It needs a Mac with Xcode, so it is not run in this project;
// to use it, add the iOS build path and an iOS simulator device name.
export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['../test/specs/**/*.spec.ts'],
  capabilities: [{
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': 'iPhone 15',
    'appium:bundleId': 'com.saucelabs.mydemoapp.ios',
    'appium:noReset': true,
  }],
};
