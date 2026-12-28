import { shared } from './wdio.shared.conf.js';

// Android run. The app is already installed on the emulator, so we attach to it
// by package and activity (noReset keeps it installed between runs).
export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['../test/specs/**/*.spec.ts'],
  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:appPackage': 'com.saucelabs.mydemoapp.android',
    'appium:appActivity': 'com.saucelabs.mydemoapp.android.view.activities.MainActivity',
    'appium:appWaitActivity': '*',
    'appium:noReset': true,
    'appium:newCommandTimeout': 240,
  }],
};
