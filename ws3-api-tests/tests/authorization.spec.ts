import { test, expect, expectResponse, addToBasket, prepareCheckout, knownDefect } from '../testSetUps/apiSetUp';
import { address } from '../data/customers';
import { errorMessageSchema, lastLoginSchema, loginSchema, statusErrorSchema, textContaining } from '../schemas/schemas';

const APPLE_JUICE = 1;

// Customer A is logged in and tries to reach customer B's data. The shop should always refuse.
test.describe('Authorization', () => {
  test("Customer A cannot view customer B's basket", knownDefect("A customer can view another customer's basket"), async ({ request, customerA, customerB }) => {
    await addToBasket(request, customerB, APPLE_JUICE, 1);
    const response = await request.get(`/rest/basket/${customerB.basketId}`, { headers: customerA.headers });

    await expectResponse(response, 403, errorMessageSchema);
  });

  test("Customer A cannot change customer B's basket", knownDefect("A customer can change another customer's basket"), async ({ request, customerA, customerB }) => {
    const itemOfB = await addToBasket(request, customerB, APPLE_JUICE, 1);
    const response = await request.put(`/api/BasketItems/${itemOfB}`, { headers: customerA.headers, data: { quantity: 3 } });

    await expectResponse(response, 403, errorMessageSchema);
  });

  test("Customer A cannot add to customer B's basket", async ({ request, customerA, customerB }) => {
    const response = await request.post('/api/BasketItems/', {
      headers: customerA.headers,
      data: { ProductId: APPLE_JUICE, BasketId: String(customerB.basketId), quantity: 1 },
    });

    await expectResponse(response, 401, textContaining('Invalid BasketId'));
  });

  test("Customer A cannot place an order from customer B's basket", async ({ request, customerA, customerB }) => {
    await addToBasket(request, customerB, APPLE_JUICE, 1);
    const orderOfA = await prepareCheckout(request, customerA);
    const response = await request.post(`/rest/basket/${customerB.basketId}/checkout`, { headers: customerA.headers, data: orderOfA });

    await expectResponse(response, 403, errorMessageSchema);
  });

  test("Customer A cannot view customer B's address", async ({ request, customerA, customerB }) => {
    const saved = await request.post('/api/Addresss/', { headers: customerB.headers, data: address });
    const addressOfB = (await saved.json()).data.id;
    const response = await request.get(`/api/Addresss/${addressOfB}`, { headers: customerA.headers });

    await expectResponse(response, 400, statusErrorSchema);
    expect(await response.text()).not.toContain(address.streetAddress);
  });
});

test.describe('Sensitive data', () => {
  test('Login token does not contain the password', knownDefect('Login token contains the password hash'), async ({ request, customerA }) => {
    const response = await request.post('/rest/user/login', { data: { email: customerA.email, password: customerA.password } });

    const { authentication } = await expectResponse(response, 200, loginSchema);
    const contents = JSON.parse(Buffer.from(authentication.token.split('.')[1], 'base64url').toString());
    expect(contents.data).not.toHaveProperty('password');
  });

  test('Logout response does not contain the password', knownDefect('Logout response exposes the password hash'), async ({ request, customerA }) => {
    const response = await request.get('/rest/saveLoginIp', { headers: customerA.headers });

    const body = await expectResponse(response, 200, lastLoginSchema);
    expect(body).not.toHaveProperty('password');
  });
});
