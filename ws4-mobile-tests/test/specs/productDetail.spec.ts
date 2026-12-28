import { expect } from '@wdio/globals';
import products from '../pageobjects/products.page.js';
import detail from '../pageobjects/product.detail.page.js';

describe('Product detail', () => {
  beforeEach(async () => {
    await driver.terminateApp('com.saucelabs.mydemoapp.android');
    await driver.activateApp('com.saucelabs.mydemoapp.android');
    await products.isLoaded();
    await products.openFirstProduct();
    await detail.isLoaded();
  });

  it('TC-MB-05 increases the quantity when plus is tapped', async () => {
    expect(await detail.getQuantity()).toBe('1');
    await detail.increaseQuantity();
    expect(await detail.getQuantity()).toBe('2');
  });

  it('TC-MB-06 does not let the quantity go below one', async () => {
    expect(await detail.getQuantity()).toBe('1');
    await detail.decreaseQuantity();
    expect(await detail.getQuantity()).toBe('1');
  });
});