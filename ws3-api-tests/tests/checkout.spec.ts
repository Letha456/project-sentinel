import { test, expect, expectResponse, addToBasket, prepareCheckout, knownDefect } from '../testSetUps/apiSetUp';
import { address } from '../data/customers';
import { addressSchema, basketSchema, errorMessageSchema, orderListSchema, orderPlacedSchema, textContaining, unauthorizedSchema, validationErrorSchema } from '../schemas/schemas';

const APPLE_JUICE = { id: 1, price: 1.99 };
const ONE_DAY_DELIVERY = 0.99;

test.describe('Checkout', () => {
  test.describe('Positive', () => {
    test('Customer can save an address', async ({ request, customerA }) => {
      const response = await request.post('/api/Addresss/', { headers: customerA.headers, data: address });

      const { data: saved } = await expectResponse(response, 201, addressSchema);
      expect(saved).toMatchObject(address);
    });

    test('Order is placed and appears in the history with the right total', async ({ request, customerA }) => {
      await addToBasket(request, customerA, APPLE_JUICE.id, 2);
      const order = await prepareCheckout(request, customerA);

      const placed = await request.post(`/rest/basket/${customerA.basketId}/checkout`, { headers: customerA.headers, data: order });
      const { orderConfirmation } = await expectResponse(placed, 200, orderPlacedSchema);

      const history = await request.get('/rest/order-history', { headers: customerA.headers });
      const { data: orders } = await expectResponse(history, 200, orderListSchema);
      expect(orders).toHaveLength(1);
      expect(orders[0].orderId).toBe(orderConfirmation);
      expect(orders[0].totalPrice).toBeCloseTo(2 * APPLE_JUICE.price + ONE_DAY_DELIVERY, 2);
    });
  });

  test.describe('Negative', () => {
    test('Address without a street or city is refused', knownDefect('Address API saves an address with missing fields'), async ({ request, customerA }) => {
      const { streetAddress, city, ...incomplete } = address;
      const response = await request.post('/api/Addresss/', { headers: customerA.headers, data: incomplete });

      await expectResponse(response, 400, validationErrorSchema);
    });

    test('Ordering with an empty basket is refused', knownDefect('Checkout accepts an order when the basket is empty'), async ({ request, customerA }) => {
      const order = await prepareCheckout(request, customerA);
      const basket = await request.get(`/rest/basket/${customerA.basketId}`, { headers: customerA.headers });
      expect((await expectResponse(basket, 200, basketSchema)).data.Products).toHaveLength(0);

      const response = await request.post(`/rest/basket/${customerA.basketId}/checkout`, { headers: customerA.headers, data: order });

      await expectResponse(response, 400, errorMessageSchema);
    });
  });

  test.describe('Authentication', () => {
    test('Saving an address without a token is refused', async ({ request }) => {
      const response = await request.post('/api/Addresss/', { data: address });

      await expectResponse(response, 401, unauthorizedSchema);
    });

    test('Order history without a token is refused', knownDefect('Order history returns 500 instead of 401 without a token'), async ({ request }) => {
      const response = await request.get('/rest/order-history');

      await expectResponse(response, 401, textContaining('UnauthorizedError'));
    });
  });
});
