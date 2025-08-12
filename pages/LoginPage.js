exports.LoginPage = 
class LoginPage{

constructor(page){

this.page= page;
this.loginlink1="//b[normalize-space()='Sign in']";
this.loginlink2= "a[aria-label='SignIn']";
this.emailInput = '#Email';
this.passInput = '#Password';
this.remButton = '.b-input';
this.loginButton = "button[type='submit']";

}


     async navigateToLogin() {
        await this.page.goto('https://www.eventbookings.com/');
        await this.page.locator(this.loginlink1).click();
        await this.page.locator(this.loginlink2).click();
    }

    async loginWithCredentials(email, password) {
        await this.page.locator(this.emailInput).fill(email);
        await this.page.locator(this.passInput).fill(password);
        await this.page.locator(this.remButton).click();
        await this.page.locator(this.loginButton).click();
    }




}