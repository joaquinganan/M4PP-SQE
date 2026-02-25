import { expect } from '@playwright/test';
const ROUTES = require('../config/routes');

class LoginPage {
  constructor(page) {
    this.page = page;
  };

  async goto() {
    await this.page.goto(ROUTES.login);
  };
  
  async expectURL(path) {
    await expect(this.page).toHaveURL(path);
  };
  
};

module.exports = LoginPage;