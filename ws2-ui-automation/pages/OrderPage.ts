import { type Locator, type Page } from '@playwright/test';
import { type Address, type Card } from '../data/orderData';

// Covers the checkout steps: address > delivery > payment > review > confirmation.
export class CheckoutPage {
  readonly couponError: Locator;
  readonly reviewPage: Locator;
  readonly confirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.couponError = page.getByText('Invalid coupon');
    this.reviewPage = page.locator('app-order-summary');
    this.confirmationMessage = page.getByText('Thank you for your purchase!');
  }

  // Step 1: address
  async addAddress(address: Address) {
    await this.page.getByRole('button', { name: 'Add New Address' }).click();
    await this.page.getByPlaceholder('Please provide a country.').fill(address.country);
    await this.page.getByPlaceholder('Please provide a name.').fill(address.fullName);
    await this.page.getByPlaceholder('Please provide a mobile number.').fill(address.mobileNum);
    await this.page.getByPlaceholder('Please provide a ZIP code.').fill(address.zipCode);
    await this.page.getByPlaceholder('Please provide an address.').fill(address.streetAddress);
    await this.page.getByPlaceholder('Please provide a city.').fill(address.city);
    await this.page.getByPlaceholder('Please provide a state.').fill(address.state);
    await this.page.locator('#submitButton').click();
  }

  async chooseAddress(streetAddress: string) {
    await this.chooseRow(streetAddress);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  // Step 2: delivery
  async chooseDelivery(name: string) {
    await this.chooseRow(name);
    await this.page.getByRole('button', { name: 'Proceed to delivery method selection' }).click();
  }

  // Step 3: payment
  async addCard(card: Card) {
    await this.page.getByText('Add new card').click();
    await this.page.getByLabel('Name', { exact: true }).fill(card.fullName);
    await this.page.getByLabel('Card Number').fill(card.cardNum);
    await this.page.getByLabel('Expiry Month').selectOption(card.expMonth);
    await this.page.getByLabel('Expiry Year').selectOption(card.expYear);
    await this.page.locator('#submitButton').click();
  }

  async applyCoupon(code: string) {
    await this.page.getByText('Add a coupon', { exact: true }).click();
    await this.page.locator('#coupon').fill(code);
    await this.page.locator('#applyCouponButton').click();
  }

  async chooseCard(cardNum: string) {
    await this.chooseRow(cardNum.slice(-4)); // only the last 4 digits are shown
    await this.page.getByRole('button', { name: 'Proceed to review' }).click();
  }

  // Step 4: review. For example: reviewLine('Delivery') finds "Delivery 0.99¤"
  reviewLine(label: 'Items' | 'Delivery' | 'Promotion' | 'Total Price') {
    return this.reviewPage.getByRole('row').filter({ hasText: label });
  }

  // Places the order and returns its number, taken from the confirmation page's address.
  async placeOrder() {
    await this.page.getByRole('button', { name: 'Complete your purchase' }).click();
    await this.page.waitForURL(/order-completion/);
    return this.page.url().split('/').pop()!;
  }

  private async chooseRow(text: string) {
    await this.page.getByRole('row').filter({ hasText: text }).getByRole('radio').check();
  }
}
