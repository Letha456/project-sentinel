import { test as base, expect, type APIRequestContext, type APIResponse } from '@playwright/test';
import Ajv from 'ajv';
import { address, card, newCustomer, type Credentials } from '../data/customers';
import { defects, type DefectId } from '../data/defects';

export type Customer = Credentials & { basketId: number; headers: { Authorization: string } };

const ajv = new Ajv({ allErrors: true });

/** Checks the status code AND the shape of the response, then returns the body. */
export async function expectResponse(response: APIResponse, status: number, schema: object) {
  const text = await response.text();
  expect(response.status(), `Wrong status. The shop answered: ${text.slice(0, 200)}`).toBe(status);

  let body: any = text;
  if (response.headers()['content-type']?.includes('application/json')) body = JSON.parse(text);

  const valid = ajv.validate(schema, body);
  expect(valid, `Response has the wrong shape: ${ajv.errorsText()}`).toBe(true);
  return body;
}

/** Registers a new customer and logs them in. */
async function createCustomer(request: APIRequestContext): Promise<Customer> {
  const credentials = newCustomer();
  const registered = await request.post('/api/Users/', { data: { ...credentials, passwordRepeat: credentials.password } });
  expect(registered.status(), 'setup: customer should be registered').toBe(201);

  const loggedIn = await request.post('/rest/user/login', { data: credentials });
  expect(loggedIn.status(), 'setup: customer should be logged in').toBe(200);
  const { token, bid } = (await loggedIn.json()).authentication;

  return { ...credentials, basketId: bid, headers: { Authorization: `Bearer ${token}` } };
}

/** Adds a product to a customer's own basket and returns the basket item's number. */
export async function addToBasket(request: APIRequestContext, customer: Customer, productId: number, quantity: number): Promise<number> {
  const response = await request.post('/api/BasketItems/', {
    headers: customer.headers,
    data: { ProductId: productId, BasketId: String(customer.basketId), quantity },
  });
  expect(response.status(), `setup: product should be added. The shop answered: ${await response.text()}`).toBe(200);
  return (await response.json()).data.id;
}

/** Saves an address and a card, and returns what the checkout needs. */
export async function prepareCheckout(request: APIRequestContext, customer: Customer) {
  const savedAddress = await request.post('/api/Addresss/', { headers: customer.headers, data: address });
  const savedCard = await request.post('/api/Cards/', { headers: customer.headers, data: card });
  expect(savedAddress.status(), 'setup: address should be saved').toBe(201);
  expect(savedCard.status(), 'setup: card should be saved').toBe(201);

  return {
    orderDetails: {
      addressId: String((await savedAddress.json()).data.id),
      paymentId: String((await savedCard.json()).data.id),
      deliveryMethodId: '1', // One Day Delivery
    },
  };
}

// Tests ask for the customers they need. Each one is new and already logged in.
export const test = base.extend<{ customerA: Customer; customerB: Customer }>({
  customerA: async ({ request }, use) => { await use(await createCustomer(request)); },
  customerB: async ({ request }, use) => { await use(await createCustomer(request)); },
});

/** Marks a test that fails because of a real defect. Jira keys live in data/defects.ts. */
export const knownDefect = (id: DefectId) => {
  const { title, jira } = defects[id];
  return { annotation: { type: 'defect', description: `${id}${jira && ` (${jira})`}: ${title}` } };
};

export { expect };
