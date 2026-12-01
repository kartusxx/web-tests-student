import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  // 1. открыть главную
  await page.goto('/');

  // 2. открыть попап входа
  await page.locator('[data-marker="login-button-desktop"]').click();

  // 3. отправить пустую форму
  await page.locator('[data-marker="login-submit-button"]').click();

  // 4. проверить ошибку Email
  const emailError = page.locator('[data-marker="email-error"]');
  await expect(emailError).toHaveText('Email обязателен');

  // 5. проверить ошибку пароля
  const passError = page.locator('[data-marker="password-error"]');
  await expect(passError).toHaveText('Пароль обязателен');
});

test('вход через API: в профиле виден email аккаунта', async ({ authedPage }) => {
  // Arrange
  const { email } = loadCredentials();
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);

  // Act
  await mainPage.openProfile();

  // Assert
  await expect(profilePage.emailValue(email)).toBeVisible();
});

test('переход к регистрации из формы входа', async ({ page }) => {
  // Arrange
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  await mainPage.open();
  await mainPage.openLogin();

  // Act
  await loginPopup.openRegistration();

  // Assert
  await expect(page.locator('[data-marker="register-header"]')).toBeVisible();
});