import { randomUUID } from 'node:crypto';
import { test, expect } from '../../fixtures/auth.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  const main = new MainPage(page);
  const popup = new LoginPopupPage(page);
  await main.openHome();
  await main.openLogin();

  await popup.submit();

  await expect(popup.emailError).toHaveText('Email обязателен');
  await expect(popup.passwordError).toHaveText('Пароль обязателен');
});

test('после входа через API в профиле виден email учебного аккаунта', async ({ authedPage }) => {
  const main = new MainPage(authedPage);
  const profile = new ProfilePage(authedPage);

  await main.openProfile();

  await expect(profile.email).toHaveText(process.env.E2E_USER_EMAIL);
  await expect(profile.email).toBeVisible();
});

test('регистрация через форму показывает введённый email в профиле', async ({ page }) => {
  const main = new MainPage(page);
  const popup = new LoginPopupPage(page);
  const registration = new RegistrationPage(page);
  const profile = new ProfilePage(page);
  const user = {
    firstName: 'Анна',
    lastName: 'Тестова',
    email: `qa-ui-${randomUUID()}@example.com`,
    password: `Qa7!${randomUUID()}`,
    birthDate: '2000-05-15',
  };
  await main.openHome();
  await main.openLogin();

  await popup.openRegistration();
  await registration.register(user);
  await main.openProfile();

  await expect(profile.email).toHaveText(user.email);
  await expect(profile.email).toBeVisible();
});
