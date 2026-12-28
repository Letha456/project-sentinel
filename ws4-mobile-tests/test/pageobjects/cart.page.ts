import BasePage from './base.page.js';

const first = (name: string) => `android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/${name}").instance(0)`;

class CartPage extends BasePage {
  get title() { return this.select({ android: first('productTV'), ios: '~cart title' }); }
  get badge() { return this.select({ android: first('cartTV'), ios: '~cart badge' }); }
  get itemsSummary() { return this.select({ android: first('itemsTV'), ios: '~item count' }); }
  get totalPrice() { return this.select({ android: first('totalPriceTV'), ios: '~total price' }); }
  get firstItemPrice() { return this.select({ android: first('priceTV'), ios: '~product price' }); }
  get firstItemQuantity() { return this.select({ android: first('noTV'), ios: '~counter amount' }); }
  get proceedButton() { return this.select({ android: '~Confirms products for checkout', ios: '~Confirms products for checkout' }); }
  get removeButtons() { return $$('~Removes product from cart'); }

  async isLoaded() { await this.title.waitForDisplayed({ timeout: 15000 }); }

  async clearCart() {
    let removes = await this.removeButtons;
    while (removes.length > 0) {
      await removes[0].click();
      await browser.pause(500);
      removes = await this.removeButtons;
    }
  }

  async totalText() { return (await this.totalPrice.getText()).trim(); }
  async firstItemPriceText() { return (await this.firstItemPrice.getText()).trim(); }
  async proceedToCheckout() { await this.proceedButton.click(); }
}

export default new CartPage();