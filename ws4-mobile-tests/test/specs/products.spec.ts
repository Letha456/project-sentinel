import { expect } from '@wdio/globals';
import products from '../pageobjects/products.page.js';
const APP = 'com.saucelabs.mydemoapp.android';

describe('Products catalog', () => {
  beforeEach(async () => {
    await driver.execute('mobile: clearApp', { appId: APP });
    await driver.activateApp(APP);
    await products.isLoaded();
  });
  
  it('TC-MB-01 shows the Products screen when the app opens', async () => {
    await products.isLoaded();
    await expect(products.screenTitle).toHaveText('Products');
  });

  it('TC-MB-02 lists several products, each with a price', async () => {
    await products.isLoaded();
    const names = await products.allProductTitles;
    const prices = await products.allProductPrices;
    expect(names.length).toBeGreaterThan(1);
    expect(prices.length).toBe(names.length);
  });

    it('TC-MB-03 shows every product price in currency format', async () => {
    await products.isLoaded();
    const prices = await products.allProductPrices;
    for (const price of prices) {
      const text = await price.getText();
      expect(text).toContain('$');
    }
  });

  it('TC-MB-04 opens the product detail page when a product is tapped', async () => {
    await products.isLoaded();
    await products.openFirstProduct();
    await expect(products.catalogList).not.toBeDisplayed();
  });
});