import { $ } from '@wdio/globals';

// Base for every page object. `select` returns the right locator for the
// platform the test is running on, so one page object serves Android and iOS.
export type PlatformSelector = { android: string; ios: string };

export default class BasePage {
  protected select(selector: PlatformSelector) {
    return $(browser.isAndroid ? selector.android : selector.ios);
  }

  protected get currentPackage() {
    return driver.getCurrentPackage();
  }
}
