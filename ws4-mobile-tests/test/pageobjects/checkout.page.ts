import BasePage from './base.page.js';

const id = (name: string) => `android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/${name}")`;

class CheckoutPage extends BasePage {
  get fullName() { return this.select({ android: id('fullNameET'), ios: '~Full Name* input field' }); }
  get address1() { return this.select({ android: id('address1ET'), ios: '~Address Line 1* input field' }); }
  get city() { return this.select({ android: id('cityET'), ios: '~City* input field' }); }
  get stateRegion() { return this.select({ android: id('stateET'), ios: '~State/Region input field' }); }
  get zip() { return this.select({ android: id('zipET'), ios: '~Zip Code* input field' }); }
  get country() { return this.select({ android: id('countryET'), ios: '~Country* input field' }); }
  get toPaymentButton() { return this.select({ android: '~Saves user info for checkout', ios: '~To Payment' }); }

  get nameOnCard() { return this.select({ android: id('nameET'), ios: '~Full Name* input field' }); }
  get cardNumber() { return this.select({ android: id('cardNumberET'), ios: '~Card Number* input field' }); }
  get expiration() { return this.select({ android: id('expirationDateET'), ios: '~Expiration Date* input field' }); }
  get securityCode() { return this.select({ android: id('securityCodeET'), ios: '~Security Code* input field' }); }
  get reviewOrderButton() { return this.select({ android: '~Saves payment info and launches screen to review checkout data', ios: '~Review Order' }); }

  get placeOrderButton() { return this.select({ android: '~Completes the process of checkout', ios: '~Place Order' }); }
  get completeMessage() { return this.select({ android: 'android=new UiSelector().textContains("Complete")', ios: '~Checkout Complete' }); }

  private async dismissKeyboard() {
    try { await driver.hideKeyboard(); } catch (e) {}
  }

  private async tap(button: WebdriverIO.Element | ChainablePromiseElement) {
    await this.dismissKeyboard();
    await button.waitForDisplayed({ timeout: 10000 });
    await button.click();
  }

  async enterAddress(a: { fullName: string; address1: string; city: string; state: string; zip: string; country: string }) {
    await this.fullName.waitForDisplayed({ timeout: 15000 });
    await this.fullName.setValue(a.fullName);
    await this.address1.setValue(a.address1);
    await this.city.setValue(a.city);
    await this.zip.setValue(a.zip);
    await this.stateRegion.setValue(a.state);
    await this.country.setValue(a.country);
    await this.tap(this.toPaymentButton);
  }

  async enterPayment(p: { nameOnCard: string; cardNumber: string; expiration: string; securityCode: string }) {
    await this.nameOnCard.waitForDisplayed({ timeout: 15000 });
    await this.nameOnCard.setValue(p.nameOnCard);
    await this.cardNumber.setValue(p.cardNumber);
    await this.expiration.setValue(p.expiration);
    await this.securityCode.setValue(p.securityCode);
    await this.tap(this.reviewOrderButton);
  }

  async placeOrder() {
    await this.tap(this.placeOrderButton);
  }
}

export default new CheckoutPage();