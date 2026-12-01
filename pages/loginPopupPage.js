import { BasePage } from './basePage.js';

export class LoginPopupPage extends BasePage {
  constructor(page) {
    super(page);
    const form = page.locator('form').filter({ has: page.locator('[data-marker="login-submit-button"]') });
    this.submitButton = form.locator('[data-marker="login-submit-button"]');
    this.registrationLink = page.locator('[data-marker="login-modal-register-link"]');
    this.emailError = form.locator('[data-marker="email-error"]');
    this.passwordError = form.locator('[data-marker="password-error"]');
  }

  async openRegistration() {
    await this.registrationLink.click();
  }

  async submit() {
    await this.submitButton.click();
  }
}
