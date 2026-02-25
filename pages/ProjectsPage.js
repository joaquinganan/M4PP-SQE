import { expect } from '@playwright/test';
import { ROUTES } from '../config/routes.js';

export default class ProjectsPage {
  constructor(page) {
    this.page = page;
  };

  async goto() {
    await this.page.goto(ROUTES.projects);
  };

  async expectURL(path) {
    await expect(this.page).toHaveURL(path);
  };

  async expectTitle(title) {
    await expect(this.page).toHaveTitle(title);
  };

};