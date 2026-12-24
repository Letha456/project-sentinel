import { expect, type Locator, type Page } from '@playwright/test';

type RegisterDetails = { email: string; password: string; repeatPassword?: string };

export class RegisterPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly repeatPassword: Locator;
  readonly securityQuestion: Locator;
  readonly securityAnswer: Locator;
  readonly registerButton: Locator;
  readonly successMessage: Locator;
  readonly duplicateEmailError: Locator;
  readonly accountMenu: Locator;
  readonly registerLink: Locator;

  constructor(private readonly page: Page) {
    this.email = page.locator('#emailControl');
    this.password = page.locator('#passwordControl');
    this.repeatPassword = page.locator('#repeatPasswordControl');
    this.securityQuestion = page.locator('#securityQuestionControl');
    this.securityAnswer = page.locator('#securityAnswerControl');
    this.registerButton = page.locator('#registerButton');
    this.successMessage = page.getByText('Registration completed successfully');
    this.duplicateEmailError = page.getByText('Email must be unique');
    this.accountMenu = page.locator('#navbarAccount');
    this.registerLink = page.getByText('Not yet a customer?');
  }
 async open() {
   await this.page.goto('/#/');
    await this.accountMenu.click();
    await this.page.locator('#navbarLoginButton').click();
   await this.registerLink.click();
  }

  // Fills in the whole form without submitting it.
  async fillForm({ email, password, repeatPassword = password }: RegisterDetails) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.repeatPassword.fill(repeatPassword);
    await this.chooseSecurityQuestion();
    await this.securityAnswer.fill('Sipho');
  }

  async chooseSecurityQuestion() {
    const firstQuestion = this.page.getByRole('option').first();
    await expect(async () => {
      await this.securityQuestion.click({ timeout: 1000 });
      await expect(firstQuestion).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 15_000 });
    await firstQuestion.click();
  }

  async submit() {
    await this.registerButton.click();
  }
}
