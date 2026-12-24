import { type Locator, type Page } from '@playwright/test';

export class BasketPage {
  readonly total: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.total = page.locator('#price');
    this.checkoutButton = page.locator('#checkoutButton');
  }

  async open() {
    await this.page.goto('/#/basket');
  }

  product(name: string) {
    return this.page.locator('mat-row').filter({ has: this.page.getByText(name, { exact: true }) });
  }

  quantity(name: string) {
    return this.product(name).locator('.mat-column-quantity');
  }

  async increaseQuantity(name: string) {
    await this.quantity(name).getByRole('button').last().click(); // the + button
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
