import { test, expect } from '../testSetUps/testSetUp';
import { asPrice, card, homeAddress, oneDayDelivery } from '../data/orderData';

test.describe('Order history', () => {
  test('Order appears in the order history after payment', { tag: '@R8' }, async ({ basketPage, checkoutPage, orderHistoryPage, readyToCheckout }) => {
    const { name, price, quantity } = readyToCheckout;

    await basketPage.open();
    await basketPage.checkout();
    await checkoutPage.chooseAddress(homeAddress.streetAddress);
    await checkoutPage.chooseDelivery(oneDayDelivery.name);
    await checkoutPage.chooseCard(card.cardNum);
    const orderNumber = await checkoutPage.placeOrder();

    await orderHistoryPage.open();
    const order = orderHistoryPage.order(orderNumber);
    await expect(order).toContainText(name);
    await expect(order).toContainText(asPrice(price * quantity + oneDayDelivery.price));
  });
});
