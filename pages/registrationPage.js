export class RegistrationPage {
  constructor(page) {
    const form = page.locator('form');
    this.firstName = form.locator('[name="first_name"]');
    this.lastName = form.locator('[name="last_name"]');
    this.email = form.locator('[name="email"]');
    this.password = form.locator('[name="password"]');
    this.confirmPassword = form.locator('[name="confirmPassword"]');
    this.birthDate = form.locator('[name="birthdate"]');
    this.submitButton = form.getByRole('button', { name: 'Зарегистрироваться' });
  }

  async register({ firstName, lastName, email, password, birthDate }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(password);
    await this.birthDate.fill(birthDate);
    await this.submitButton.click();
  }
}
