import { shared } from './wdio.shared.conf.js';

// Android run. noReset keeps the app installed between runs. We deliberately do
// not pin appActivity: MainActivity is not exported, so Appium resolves the
// app's launcher activity itself (works on API 34 in CI and on older emulators).
export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['../test/specs/**/*.spec.ts'],
  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:appPackage': 'com.saucelabs.mydemoapp.android',
    'appium:appWaitActivity': '*',
    'appium:noReset': true,
    'appium:newCommandTimeout': 240,
  }],
};