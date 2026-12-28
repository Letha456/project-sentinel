import BasePage from './base.page.js';

const id = (name: string) => `android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/${name}")`;

class LoginPage extends BasePage {
  get menuButton() { return this.select({ android: '~View menu', ios: '~View menu' }); }
  get loginMenuItem() { return this.select({ android: '~Login Menu Item', ios: '~Login Menu Item' }); }
  get usernameField() { return this.select({ android: id('nameET'), ios: '~Username input field' }); }
  get passwordField() { return this.select({ android: id('passwordET'), ios: '~Password input field' }); }
  get loginButton() { return this.select({ android: '~Tap to login with given credentials', ios: '~Login button' }); }
  get firstPresetUser() { return this.select({ android: 'android=new UiSelector().description("Tap to use this username for login").instance(0)', ios: '~standard user' }); }

  async isLoaded() { await this.loginButton.waitForDisplayed({ timeout: 15000 }); }

  async open() {
    await this.menuButton.click();
    await this.loginMenuItem.click();
    await this.isLoaded();
  }

  async login(username: string, password: string) {
    await this.usernameField.setValue(username);
    await this.passwordField.setValue(password);
    await this.loginButton.click();
  }

  async loginAsStandardUser() {
    await this.firstPresetUser.click();
    await this.loginButton.click();
  }
}

export default new LoginPage();