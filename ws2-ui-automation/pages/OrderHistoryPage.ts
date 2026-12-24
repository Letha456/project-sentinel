import { type Page } from '@playwright/test';

export class OrderHistoryPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/#/order-history');
  }

  order(orderNumber: string) {
    return this.page.locator('app-order-history .table-container').filter({ hasText: orderNumber });
  }
}
