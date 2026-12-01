export class ProfilePage {
  constructor(page) {
    this.email = page.getByRole('main').getByText('Email:', { exact: true }).locator('xpath=following-sibling::span');
  }
}
