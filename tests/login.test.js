import {test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import  {DashBoard } from '../pages/DashBoard'

test ('test', async ({page}) => {

//login
const login = new LoginPage(page);
const dashboardPage = new DashBoard(page);
await login.navigateToLogin();
await login.loginWithCredentials('siam589971@gmail.com','Si@m901234');

await page.waitForTimeout(10000)

      
    // Verify the dashboard page title
    await dashboardPage.verifyPageTitle('EventBookings');
    
    


})

