import BasePage from './base.page.js';

class ProductsPage extends BasePage {
  get screenTitle() { return this.select({ android: '~title', ios: '~title' }); }
  get menuButton() { return this.select({ android: '~View menu', ios: '~View menu' }); }
  get cartButton() { return this.select({ android: '~View cart', ios: '~View cart' }); }
  get catalogList() { return $('~Displays all products of catalog'); }

  get allProductTitles() { return $$('~Product Title'); }
  get allProductPrices() { return $$('~Product Price'); }
  get firstProductTitle() { return $('android=new UiSelector().description("Product Title").instance(0)'); }
  get firstProductImage() { return $('android=new UiSelector().description("Product Image").instance(0)'); }

  productByName(name: string) {
    return $(`android=new UiSelector().textContains("${name}")`);
  }

  openProductByName(name: string) {
    return $(`//android.view.ViewGroup[.//android.widget.TextView[@text="${name}"]]//android.widget.ImageView[@content-desc="Product Image"]`).click();
  }

  async isLoaded() {
    await this.screenTitle.waitForDisplayed({ timeout: 30000 });
  }
  async openCart() { await this.cartButton.click(); }
 

  async openFirstProduct() { await this.firstProductImage.click(); }
}

export default new ProductsPage();