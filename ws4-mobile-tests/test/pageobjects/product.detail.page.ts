import BasePage from './base.page.js';

class ProductDetailPage extends BasePage {
  get title() { return this.select({ android: 'android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/productTV")', ios: '~product title' }); }
  get price() { return this.select({ android: 'android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/priceTV")', ios: '~product price' }); }
  get quantityValue() { return this.select({ android: 'android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/noTV")', ios: '~counter amount' }); }
  get increaseButton() { return this.select({ android: '~Increase item quantity', ios: '~Increase item quantity' }); }
  get decreaseButton() { return this.select({ android: '~Decrease item quantity', ios: '~Decrease item quantity' }); }
  get addToCartButton() { return this.select({ android: '~Tap to add product to cart', ios: '~Tap to add product to cart' }); }
  get cartButton() { return this.select({ android: '~View cart', ios: '~View cart' }); }

  colorOption(name: string) { return this.select({ android: `~${name} color`, ios: `~${name} color` }); }

  async isLoaded() { await this.addToCartButton.waitForDisplayed({ timeout: 15000 }); }
  async getQuantity() { return (await this.quantityValue.getText()).trim(); }
  async increaseQuantity() { await this.increaseButton.click(); }
  async decreaseQuantity() { await this.decreaseButton.click(); }
  async addToCart() { await this.addToCartButton.click(); }
  async openCart() { await this.cartButton.click(); }
    
}

export default new ProductDetailPage();