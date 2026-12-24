import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { card, homeAddress, workAddress } from '../data/orderData';
import { appleJuice } from '../data/products';
import { newUser, type User } from '../data/users';
import { BasketPage } from '../pages/BasketPage';
import { CheckoutPage } from '../pages/OrderPage';
import { LoginPage } from '../pages/LoginPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';
import { ProductsPage } from '../pages/ProductsPage';
import { RegisterPage } from '../pages/RegisterPage';

type LoggedInUser = User & { token: string; basketId: number };

type TestSetUp = {
  loginPage: LoginPage;
  registerPage: RegisterPage;
  productsPage: ProductsPage;
  basketPage: BasketPage;
  checkoutPage: CheckoutPage;
  orderHistoryPage: OrderHistoryPage;
  registeredUser: User;
  loggedInUser: LoggedInUser;
  basketWithProduct: { name: string; price: number; quantity: number };
  readyToCheckout: { name: string; price: number; quantity: number };
};

// Sends data to the shop and stops the test early if the shop refuses it.
async function send(request: APIRequestContext, path: string, data: object, token?: string) {
  const response = await request.post(path, {
    data,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  // Show the shop's own reason, for example "We are out of stock!"
  expect(response.ok(), `setup: POST ${path} returned ${response.status()}: ${await response.text()}`).toBe(true);
  return response.json();
}

export const test = base.extend<TestSetUp>({
  // Hide the welcome and cookie pop-ups in every test.
  context: async ({ context, baseURL }, use) => {
    await context.addCookies([
      { name: 'welcomebanner_status', value: 'dismiss', url: baseURL! },
      { name: 'cookieconsent_status', value: 'dismiss', url: baseURL! },
    ]);
    await use(context);
  },

  // ---------- Pages ----------
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  registerPage: async ({ page }, use) => { await use(new RegisterPage(page)); },
  productsPage: async ({ page }, use) => { await use(new ProductsPage(page)); },
  basketPage: async ({ page }, use) => { await use(new BasketPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  orderHistoryPage: async ({ page }, use) => { await use(new OrderHistoryPage(page)); },

  // ---------- Starting points: each one builds on the one before ----------

  // A new account.
  registeredUser: async ({ request }, use) => {
    const user = newUser();
    await send(request, '/api/Users', { ...user, passwordRepeat: user.password });
    await use(user);
  },

  // That account, already logged in.
  loggedInUser: async ({ page, context, request, baseURL, registeredUser }, use) => {
    const { authentication } = await send(request, '/rest/user/login', registeredUser);
    const { token, bid: basketId } = authentication;

    // Store the login where the shop keeps it, then reload so the shop notices.
    await context.addCookies([{ name: 'token', value: token, url: baseURL! }]);
    await page.goto('/');
    await page.evaluate(([token, basketId]) => {
      localStorage.setItem('token', token);
      sessionStorage.setItem('bid', basketId);
    }, [token, String(basketId)]);
    await page.reload();

    await use({ ...registeredUser, token, basketId });
  },

  // Logged in, with 2 apple juices in the basket.
  basketWithProduct: async ({ request, loggedInUser }, use) => {
    const quantity = 2;
    await send(request, '/api/BasketItems', {
      ProductId: appleJuice.id, BasketId: String(loggedInUser.basketId), quantity,
    }, loggedInUser.token);
    await use({ name: appleJuice.name, price: appleJuice.price, quantity });
  },

  // All of the above, plus two saved addresses and a saved card.
  readyToCheckout: async ({ request, loggedInUser, basketWithProduct }, use) => {
    await send(request, '/api/Addresss', homeAddress, loggedInUser.token); // the shop spells it this way
    await send(request, '/api/Addresss', workAddress, loggedInUser.token);
    await send(request, '/api/Cards', card, loggedInUser.token);
    await use(basketWithProduct);
  },
});

export { expect };
