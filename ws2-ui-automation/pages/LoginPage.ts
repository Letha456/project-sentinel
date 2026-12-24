import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly registerLink: Locator;
  readonly accountMenu: Locator;
  readonly logoutButton: Locator;

  constructor(private readonly page: Page) {
    this.email = page.locator('#email');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#loginButton');
    this.registerLink = page.getByText('Not yet a customer?');
  
    this.accountMenu = page.locator('#navbarAccount');
    this.logoutButton = page.locator('#navbarLogoutButton');
  }



  async open() {
    await this.page.goto('/#/');
    await this.accountMenu.click();
    await this.page.locator('#navbarLoginButton').click();
  }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
