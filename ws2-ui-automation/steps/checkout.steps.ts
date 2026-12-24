import { expect } from '@playwright/test';
import { asPrice, card, homeAddress } from '../data/orderData';
import { Given, When, Then } from './bddSetUp';

// `readyToCheckout` logs in and prepares the basket, address and card.
// The checks make sure the sentence matches what was really prepared.
Given('I am logged in with {int} apple juices at {float} each in my basket', async ({ readyToCheckout }, quantity: number, price: number) => {
  expect(readyToCheckout.quantity).toBe(quantity);
  expect(readyToCheckout.price).toBe(price);
});

When('I check out with {string}', async ({ basketPage, checkoutPage }, delivery: string) => {
  await basketPage.open();
  await basketPage.checkout();
  await checkoutPage.chooseAddress(homeAddress.streetAddress);
  await checkoutPage.chooseDelivery(delivery);
  await checkoutPage.chooseCard(card.cardNum);
});

// Stops on the payment page, where the coupon message appears.
When('I check out with {string} and the coupon {string}', async ({ basketPage, checkoutPage }, delivery: string, coupon: string) => {
  await basketPage.open();
  await basketPage.checkout();
  await checkoutPage.chooseAddress(homeAddress.streetAddress);
  await checkoutPage.chooseDelivery(delivery);
  await checkoutPage.applyCoupon(coupon);
});

When('I place the order', async ({ checkoutPage, order }) => {
  order.number = await checkoutPage.placeOrder();
});

Then('I should see an order confirmation', async ({ checkoutPage }) => {
  await expect(checkoutPage.confirmationMessage).toBeVisible();
});

Then('the products should cost {float}', async ({ checkoutPage }, amount: number) => {
  await expect(checkoutPage.reviewLine('Items')).toContainText(asPrice(amount));
});

Then('the delivery should cost {float}', async ({ checkoutPage }, amount: number) => {
  await expect(checkoutPage.reviewLine('Delivery')).toContainText(asPrice(amount));
});

Then('the total should be {float}', async ({ checkoutPage }, amount: number) => {
  await expect(checkoutPage.reviewLine('Total Price')).toContainText(asPrice(amount));
});

Then('I should see that the coupon is invalid', async ({ checkoutPage }) => {
  await expect(checkoutPage.couponError).toBeVisible();
});

Then('I should get no discount', async ({ checkoutPage }) => {
  await checkoutPage.chooseCard(card.cardNum); // carry on to the review page
  await expect(checkoutPage.reviewLine('Promotion')).toContainText(asPrice(0));
});

Then('the order should be in my order history with a total of {float}', async ({ orderHistoryPage, order }, total: number) => {
  await orderHistoryPage.open();
  await expect(orderHistoryPage.order(order.number)).toContainText(asPrice(total));
});
