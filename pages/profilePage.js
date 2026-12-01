import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  emailValue(email) {
    return this.page.getByText(email, { exact: true });
  }
}