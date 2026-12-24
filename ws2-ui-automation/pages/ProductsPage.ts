import { type Locator, type Page } from '@playwright/test';

export class ProductsPage {
  readonly noResultsMessage: Locator;

  constructor(private readonly page: Page) {
    this.noResultsMessage = page.getByText('No results found');
  }

  async open() {
    await this.page.goto('/#/search');
  }

  // Exact name, because "Pineapple Juice" also contains "apple juice".
  product(name: string) {
    return this.page.locator('article.product').filter({ has: this.page.getByText(name, { exact: true }) });
  }

  addedMessage(name: string) {
    return this.page.getByText(`Placed ${name} into basket.`);
  }

  async addToBasket(name: string) {
    await this.product(name).getByRole('button', { name: 'Add to Basket' }).click();
  }

  async search(text: string) {
    await this.page.getByRole('button', { name: 'Open search' }).click();
    const searchBox = this.page.locator('#searchQuery input');
    await searchBox.fill(text);
    await searchBox.press('Enter');
  }
}
