

import { expect } from '@playwright/test';

exports.DashBoard = 

class DashBoard {
   constructor(page) {
        this.page = page;
  }

// Navigate to the Dashboard Page
async navigateToDashboard() {
       await this.page.goto('https://www.eventbookings.com/b/member/account')
  }

// Method to verify the page title
    async verifyPageTitle(expectedTitle) {
        await expect(this.page).toHaveTitle(expectedTitle);
}
}