import { test, expect, expectResponse } from '../testSetUps/apiSetUp';
import { productListSchema } from '../schemas/schemas';

test.describe('Products', () => {
  test.describe('Positive', () => {
    test('Search returns only matching products', async ({ request }) => {
      const response = await request.get('/rest/products/search', { params: { q: 'juice' } });

      const { data: products } = await expectResponse(response, 200, productListSchema);
      expect(products.length).toBeGreaterThan(0);
      for (const product of products) {
        expect(`${product.name} ${product.description}`.toLowerCase()).toContain('juice');
      }
    });

    test('Response has the right headers', async ({ request }) => {
      const response = await request.get('/rest/products/search', { params: { q: 'juice' } });

      await expectResponse(response, 200, productListSchema);
      expect(response.headers()['content-type']).toContain('application/json');
      expect(response.headers()['x-content-type-options']).toBe('nosniff'); // stops browsers guessing the file type
    });
  });

  test.describe('Negative', () => {
    test('Search with no match returns an empty list', async ({ request }) => {
      const response = await request.get('/rest/products/search', { params: { q: 'no-such-product' } });

      const { data: products } = await expectResponse(response, 200, productListSchema);
      expect(products).toHaveLength(0);
    });
  });
});
