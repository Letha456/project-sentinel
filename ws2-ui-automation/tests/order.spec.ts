import { test, expect } from '../testSetUps/testSetUp';
import { asPrice, card, homeAddress, oneDayDelivery, workAddress } from '../data/orderData';
import { appleJuice } from '../data/products';

test.describe('Order', () => {
  // The full customer journey. Only the account is created beforehand.
  test('User makes a full order', { tag: '@R4' }, async ({ page, loginPage, productsPage, basketPage, checkoutPage, registeredUser }) => {
    await test.step('Log in', async () => {
      await loginPage.open();
      await loginPage.login(registeredUser.email, registeredUser.password);
      await expect(page).not.toHaveURL('/#/login');
    });

    await test.step('Add a product and go to checkout', async () => {
      await productsPage.open();
      await productsPage.addToBasket(appleJuice.name);
      await expect(productsPage.addedMessage(appleJuice.name)).toBeVisible();
      await basketPage.open();
      await expect(basketPage.product(appleJuice.name)).toBeVisible();
      await basketPage.checkout();
    });

    await test.step('Enter the address details, delivery details and payment details', async () => {
      await checkoutPage.addAddress(homeAddress);
      await checkoutPage.chooseAddress(homeAddress.streetAddress);
      await checkoutPage.chooseDelivery(oneDayDelivery.name);
      await checkoutPage.addCard(card);
      await checkoutPage.chooseCard(card.cardNum);
    });

    await test.step('Place the order', async () => {
      await checkoutPage.placeOrder();
      await expect(checkoutPage.confirmationMessage).toBeVisible();
    });
  });

  test('Order goes to the address the user chose', { tag: '@R5' }, async ({ basketPage, checkoutPage, readyToCheckout }) => {
    await basketPage.open();
    await basketPage.checkout();
    await checkoutPage.chooseAddress(workAddress.streetAddress);
    await checkoutPage.chooseDelivery(oneDayDelivery.name);
    await checkoutPage.chooseCard(card.cardNum);

    await expect(checkoutPage.reviewPage).toContainText(workAddress.streetAddress);
    await expect(checkoutPage.reviewPage).not.toContainText(homeAddress.streetAddress);
  });

  test('User is charged for the products plus delivery', { tag: '@R6' }, async ({ basketPage, checkoutPage, readyToCheckout }) => {
    const itemsTotal = readyToCheckout.price * readyToCheckout.quantity;

    await basketPage.open();
    await basketPage.checkout();
    await checkoutPage.chooseAddress(homeAddress.streetAddress);
    await checkoutPage.chooseDelivery(oneDayDelivery.name);
    await checkoutPage.chooseCard(card.cardNum);

    await expect(checkoutPage.reviewLine('Items')).toContainText(asPrice(itemsTotal));
    await expect(checkoutPage.reviewLine('Delivery')).toContainText(asPrice(oneDayDelivery.price));
    await expect(checkoutPage.reviewLine('Total Price')).toContainText(asPrice(itemsTotal + oneDayDelivery.price));
  });

  test('Invalid coupon is refused and gives no discount', { tag: '@R7' }, async ({ basketPage, checkoutPage, readyToCheckout }) => {
    await basketPage.open();
    await basketPage.checkout();
    await checkoutPage.chooseAddress(homeAddress.streetAddress);
    await checkoutPage.chooseDelivery(oneDayDelivery.name);
    await checkoutPage.applyCoupon('NOTREAL123'); 
    await expect(checkoutPage.couponError).toBeVisible();

    await checkoutPage.chooseCard(card.cardNum);
    await expect(checkoutPage.reviewLine('Promotion')).toContainText(asPrice(0));
  });
});
