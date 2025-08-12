
import { expect } from '@playwright/test';

exports.SignupPage = 

class SignupPage {
    constructor(page) {
        this.page = page;

        // Signup fields
        this.firstNameInput = "//input[@id='FirstName']";
        this.lastNameInput = '#LastName';
        this.emailInput = '#Email';
        this.passwordInput = '#Password';
        this.confirmPasswordInput = '#ConfirmPassword';
        this.signUpButton = '#btnSubmit';
        this.errorMessage = '.validation-summary-errors';

        // Login fields
         this.loginEmailInput = page.locator('input[placeholder="Email address"]');
         this.loginPasswordInput = page.locator('input[placeholder="Password"]');
         this.loginButton = page.locator('button:has-text("Log in")');

        // Logout button
            this.logoutButton = page.locator('button:has-text("Log out")');
            this.passwordError = page.locator('#Password-error');
        
    }

    // Navigate to Signup Page
    async navigateToSignup() {
        await this.page.goto('https://identity.eventbookings.com/auth/signup?');
    }

    // Navigate to Login Page
    async navigateToLogin() {
        await this.page.goto('https://www.eventbookings.com/');
    }

    // Fill signup form
    async fillSignupForm(firstName, lastName, email, password) {

       // await this.page.locator(this.emailInput).fill(email);
        await this.page.locator(this.firstNameInput).fill(firstName);
        await this.page.locator(this.lastNameInput).fill(lastName);
        await this.page.locator(this.emailInput).fill(email);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.confirmPasswordInput).fill(password);
    }

    // Complete signup process
    async signupWithCredentials(firstName, lastName, email, password) {
        await this.fillSignupForm(firstName, lastName, email, password);
        await this.page.locator(this.signUpButton).click();
    }

    // Login process
    async loginWithCredentials(email, password) {
        await this.loginEmailInput.fill(email);
        await this.loginPasswordInput.fill(password);
        await this.loginButton.click();
    }

    // // Logout process
    async logout() {
        
         await this.logoutButton.click();
    }

    //Verification methods

         async waitForSuccessfulSignup() {
              await this.page.waitForURL('https://www.eventbookings.com/');
             
            }



     async verifyAutoLogin() {
         await this.page.waitForSelector('button:has-text("Log out")', { timeout: 30000 });
        // await expect(this.logoutButton).toBeVisible();
     }
    

    async verifyLoginSuccessful() {
       
        await expect(this.logoutButton).toBeVisible();
    }

  async verifySignupError(type = 'general') {
        if (type === 'general') {
            await expect(this.errorMessage).toBeVisible();
        } else if (type === 'password') {
            await expect(this.passwordError).toBeVisible();
        }
    }
}

