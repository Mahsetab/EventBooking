
import { test , expect} from '@playwright/test'
import { SignupPage } from '../pages/SignupPage'

const BASE_PASSWORD = 'StrongPass123!';

test.describe('Signup Flow Automation', () => {
    let signupPage;
    let uniqueEmail;

    test.beforeEach(async ({ page }) => {
        signupPage = new SignupPage(page);
        uniqueEmail = `testuser+${Date.now()}@gmail.com`; // Gmail alias trick
    });

    test('Complete Signup Flow', async ({ page }) => {
     
        await signupPage.navigateToSignup();

    
        await signupPage.signupWithCredentials('mh', 'Hassan', uniqueEmail, BASE_PASSWORD);

    
        await signupPage.verifyAutoLogin();

   
        await page.screenshot({ path: 'signup-success.png', fullPage: true });

      
        await signupPage.logout();

    
        await signupPage.navigateToLogin();
        await signupPage.loginWithCredentials(uniqueEmail, BASE_PASSWORD);
        await signupPage.verifyLoginSuccessful();

     
        await signupPage.navigateToSignup('https://example.com/signup');
        await signupPage.signupWithCredentials('mh', 'Hassan', uniqueEmail, BASE_PASSWORD);
        await signupPage.verifySignupError('general');

       
        const weakEmail = `testuser+weak${Date.now()}@gmail.com`;
        await signupPage.signupWithCredentials('mh', 'Hassan', weakEmail, '123');
        await signupPage.verifySignupError('password');
    });
});
