
const {expect} = require('@playwright/test')
//This class represents the login page of the application and provides methods to interact with the login functionality.
class LoginPage {
    
    //Class constructor to initialize the page and locators for username, password, and login button
    constructor(page) {
        this.page = page;   
        this.usernameInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-btn');
        this.logoutButton = page.locator("#logout-btn");
        this.invalid = page.locator("//p[@class='mt-1 text-xs text-red-600']");
        this.invalidPasswordpop = page.locator("p.text-sm.font-medium.flex-1.leading-snug");
        this.signInHeading = page.locator('h1');
        //this.invalidPasswordLen = page.locator('p:has-text("Password must be at least 6 characters")')
    }   


    //Method to validate login by filling in the username and password fields and clicking the login button
    async validateLogin(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        //await this.page(pause);
        await this.page.waitForLoadState('networkidle');
    }  

    async goToLoginPage() {
        await this.page.goto('/login');
    }

    async goToBooking() {
        await this.page.goto('https://eventhub.rahulshettyacademy.com/bookings')
    }

    async logOut() {
        await this.logoutButton.click();
    }

    //Invalid username
    async validateInvalidUsername() {
       await expect(this.invalid).toBeVisible();
       await expect(this.invalid).toHaveText("Enter a valid email");
        
  
    }

    //Invalid Password with valid username
    async validateInvalidPassword() {
       await expect(this.invalidPasswordpop).toBeVisible();
       await expect(this.invalidPasswordpop).toHaveText("Invalid email or password")
        
  
    }

    //Invalid Password length (less than 6)
    async validatePasswordlen() {
       await expect(this.invalid).toBeVisible();
       await expect(this.invalid).toHaveText("Password must be at least 6 characters");
  
    }

    async validateLoginURL(){
        await expect (this.page).toHaveURL("https://eventhub.rahulshettyacademy.com/login");
    }

    async validateLoginElements(){
        await expect(this.signInHeading).toHaveText('Sign in to EventHub');
    }
}

module.exports = { LoginPage };

