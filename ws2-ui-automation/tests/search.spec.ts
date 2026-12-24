import { test, expect } from '../testSetUps/testSetUp';
import { appleJuice, bananaJuice } from '../data/products';

test.describe('Search', { tag: '@R9' }, () => {
  test('User finds a product by name', async ({ productsPage }) => {
    await productsPage.open();
    await expect(productsPage.product(bananaJuice.name)).toBeVisible();

    await productsPage.search('Apple Juice');

    await expect(productsPage.product(appleJuice.name)).toBeVisible();
    await expect(productsPage.product(bananaJuice.name)).toBeHidden();
  });

  test('User is told when no products match', async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.search('no-such-product');

    await expect(productsPage.noResultsMessage).toBeVisible();
  });
});
