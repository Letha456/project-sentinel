import { expect } from '@wdio/globals';
import products from '../pageobjects/products.page.js';
import login from '../pageobjects/login.page.js';

const APP = 'com.saucelabs.mydemoapp.android';

describe('Login', () => {
  beforeEach(async () => {
    await driver.execute('mobile: clearApp', { appId: APP });
    await driver.activateApp(APP);
    await products.isLoaded();
    await login.open();
  });

  it('TC-MB-10 lets a registered user log in', async () => {
    await login.loginAsStandardUser();
    await expect(products.screenTitle).toHaveText('Products');
  });

  it('TC-MB-11 refuses an invalid username and password', async () => {
    await login.login('wrong@example.com', 'wrongpass');
    await expect(login.usernameField).toBeDisplayed();
  });
});