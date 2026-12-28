import { expect } from '@wdio/globals';
import products from '../pageobjects/products.page.js';
import detail from '../pageobjects/product.detail.page.js';
import cart from '../pageobjects/cart.page.js';

const APP = 'com.saucelabs.mydemoapp.android';

describe('Cart', () => {
    beforeEach(async () => {
    await driver.execute('mobile: clearApp', { appId: APP });
    await driver.activateApp(APP);
    await products.isLoaded();
    await products.openFirstProduct();
    await detail.isLoaded();
  });
  

  it('TC-MB-07 adds a product to the cart with quantity one', async () => {
    await detail.addToCart();
    await detail.openCart();
    await cart.isLoaded();
    await expect(cart.title).toHaveText('My Cart');
    await expect(cart.firstItemQuantity).toHaveText('1');
    await expect(cart.badge).toHaveText('1');
  });

  it('TC-MB-08 shows a cart total equal to the item price for a single item', async () => {
    await detail.addToCart();
    await detail.openCart();
    await cart.isLoaded();
    const itemPrice = await cart.firstItemPriceText();
    const total = await cart.totalText();
    expect(total).toBe(itemPrice);
  });

    it('TC-MB-09 charges twice the unit price for a quantity of two', async () => {
    await detail.increaseQuantity();
    await detail.addToCart();
    await detail.openCart();
    await cart.isLoaded();

    await expect(cart.firstItemQuantity).toHaveText('2');

    const unit = Number((await cart.firstItemPriceText()).replace(/[^0-9.]/g, ''));
    const total = Number((await cart.totalText()).replace(/[^0-9.]/g, ''));
    expect(total).toBeCloseTo(unit * 2, 2);
  });

});