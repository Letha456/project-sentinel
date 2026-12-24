import { test, expect } from '../testSetUps/testSetUp';
import { asPrice } from '../data/orderData';
import { appleJuice } from '../data/products';

test.describe('Basket', () => {
  test('User adds a product to the basket', { tag: '@R2' }, async ({ productsPage, basketPage, loggedInUser }) => {
    await productsPage.open();
    await productsPage.addToBasket(appleJuice.name);
    await expect(productsPage.addedMessage(appleJuice.name)).toBeVisible();

    await basketPage.open();
    await expect(basketPage.product(appleJuice.name)).toBeVisible();
    await expect(basketPage.quantity(appleJuice.name)).toHaveText('1');
  });

  test('Total updates when the user changes the quantity', { tag: '@R3' }, async ({ basketPage, basketWithProduct }) => {
    const { name, price, quantity } = basketWithProduct;
    await basketPage.open();
    await expect(basketPage.total).toHaveText(`Total Price: ${asPrice(price * quantity)}`);

    await basketPage.increaseQuantity(name);

    await expect(basketPage.quantity(name)).toHaveText(String(quantity + 1));
    await expect(basketPage.total).toHaveText(`Total Price: ${asPrice(price * (quantity + 1))}`);
  });

   test('Basket is kept when the user logs out and back in', { tag: '@R10' }, async ({ page, loginPage, basketPage, basketWithProduct, registeredUser }) => {
    const { name, quantity } = basketWithProduct;
    await basketPage.open();
    await expect(basketPage.product(name)).toBeVisible();

    await loginPage.accountMenu.click();
    await loginPage.logoutButton.click();
    await loginPage.open();
    await loginPage.login(registeredUser.email, registeredUser.password);
    await expect(page).not.toHaveURL('/#/login');

    await basketPage.open();
    await expect(basketPage.quantity(name)).toHaveText(String(quantity));
  });
});
