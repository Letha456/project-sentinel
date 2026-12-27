import { test, expect, expectResponse, addToBasket, knownDefect } from '../testSetUps/apiSetUp';
import { basketItemSchema, basketSchema, errorMessageSchema, textContaining } from '../schemas/schemas';

const APPLE_JUICE = 1;

test.describe('Basket', () => {
  test.describe('Positive', () => {
    test('Added product appears in the basket', async ({ request, customerA }) => {
      await addToBasket(request, customerA, APPLE_JUICE, 2);
      const response = await request.get(`/rest/basket/${customerA.basketId}`, { headers: customerA.headers });

      const { data: basket } = await expectResponse(response, 200, basketSchema);
      expect(basket.Products).toHaveLength(1);
      expect(basket.Products[0].id).toBe(APPLE_JUICE);
      expect(basket.Products[0].BasketItem.quantity).toBe(2);
    });
  });

  test.describe('Negative', () => {
    test('Product that does not exist is refused', knownDefect('Adding a non-existent product returns 500 instead of 404'), async ({ request, customerA }) => {
      const response = await request.post('/api/BasketItems/', {
        headers: customerA.headers,
        data: { ProductId: 999999, BasketId: String(customerA.basketId), quantity: 1 },
      });

      await expectResponse(response, 404, errorMessageSchema);
    });
  });

  test.describe('Boundary', () => {
    test('Quantity of 1 is accepted', async ({ request, customerA }) => {
      const itemId = await addToBasket(request, customerA, APPLE_JUICE, 2);
      const response = await request.put(`/api/BasketItems/${itemId}`, { headers: customerA.headers, data: { quantity: 1 } });

      const { data: item } = await expectResponse(response, 200, basketItemSchema);
      expect(item.quantity).toBe(1);
    });

    for (const quantity of [0, -1]) {
      test(`Quantity of ${quantity} is refused`, knownDefect('Basket accepts a quantity below 1'), async ({ request, customerA }) => {
        const itemId = await addToBasket(request, customerA, APPLE_JUICE, 1);
        const response = await request.put(`/api/BasketItems/${itemId}`, { headers: customerA.headers, data: { quantity } });

        await expectResponse(response, 400, errorMessageSchema);
      });
    }

    test('One more than the stock is refused', async ({ request, customerA }) => {
      const { data: stock } = await (await request.get('/api/Quantitys/')).json();
      // No other test buys this product, so its stock doesn't change while we test.
      const product = stock.filter((s: any) => s.ProductId !== APPLE_JUICE && !s.limitPerUser && s.quantity > 1)[0];
      const itemId = await addToBasket(request, customerA, product.ProductId, product.quantity); // exactly the stock is accepted

      const response = await request.put(`/api/BasketItems/${itemId}`, { headers: customerA.headers, data: { quantity: product.quantity + 1 } });

      await expectResponse(response, 400, errorMessageSchema);
    });
  });

  test.describe('Authentication', () => {
    test('Viewing a basket without a token is refused', async ({ request, customerA }) => {
      const response = await request.get(`/rest/basket/${customerA.basketId}`);

      await expectResponse(response, 401, textContaining('UnauthorizedError'));
    });
  });
});
