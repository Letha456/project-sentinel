import { expect } from '@wdio/globals';
import products from '../pageobjects/products.page.js';
import productDetail from '../pageobjects/product.detail.page.js';
import cart from '../pageobjects/cart.page.js';
import login from '../pageobjects/login.page.js';
import checkout from '../pageobjects/checkout.page.js';

const APP = 'com.saucelabs.mydemoapp.android';

describe('Order journey', () => {
  beforeEach(async () => {
    await driver.execute('mobile: clearApp', { appId: APP });
    await driver.activateApp(APP);
    await products.isLoaded();
  });

  it('TC-MB-12 completes a full purchase from product to confirmation', async () => {
    await products.openFirstProduct();
    await productDetail.addToCart();
    await productDetail.openCart();
    await cart.proceedToCheckout();

    await login.loginAsStandardUser();

    await checkout.enterAddress({
      fullName: 'Sipho Sehlapelo',
      address1: '123 Test Street',
      city: 'Johannesburg',
      state: 'Gauteng',
      zip: '2000',
      country: 'South Africa'
    });

    await checkout.enterPayment({
      nameOnCard: 'Sipho Sehlapelo',
      cardNumber: '4111111111111111',
      expiration: '12/27',
      securityCode: '123'
    });

    await checkout.placeOrder();

    await expect(checkout.completeMessage).toBeDisplayed();
  });
});