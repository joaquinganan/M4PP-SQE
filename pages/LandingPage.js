import { expect } from '@playwright/test';
const ROUTES = require('../config/routes');

class LandingPage {
  constructor(page) {
    this.page = page;
  };

  async goto() {
    await this.page.goto(ROUTES.magicRegistration);
  };

  async expectURL(path) {
    await expect(this.page).toHaveURL(path);
  };

  async expectTitle(title) {
    await expect(this.page).toHaveTitle(title);
  };

};

module.exports = LandingPage;