
//SCENARIO #1
// Start the EventHub automation framework the way a real team would: a clean Playwright project, 
// a LoginPage handed out by a POManager, login data in a JSON file, 
// positive and negative login tests — and run them across several browsers from one configuration file.

const {test, expect} = require('@playwright/test')
const {POModel} = require('../pages/POModel');
const loginDataSet = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));

 
//SCENARIO #1
test('Validate Valid Login', async({page}) => {

    const poModel = new POModel(page);
    const loginPage = poModel.getLoginPage();
    const dashboardPage = poModel.getDashboardPage();

    //Validate Valid username password
    await loginPage.goToLoginPage();
    await loginPage.validateLogin(loginDataSet[0].username,loginDataSet[0].password);
    expect (await dashboardPage.validateuserEmailDisplay(loginDataSet[0].username))
    await loginPage.logOut();
    //await page.waitFor();

    //Validate invalid User name
    await loginPage.goToLoginPage();
    await loginPage.validateLogin(loginDataSet[1].username,loginDataSet[1].password);
    await loginPage.validateInvalidUsername();
  

    //Validate invalid Password
    await loginPage.goToLoginPage();
    await loginPage.validateLogin(loginDataSet[2].username,loginDataSet[2].password);
    await loginPage.validateInvalidPassword();

    //Validate invalid Password Length
    await loginPage.goToLoginPage();
    await loginPage.validateLogin(loginDataSet[3].username,loginDataSet[3].password);
    await loginPage.validatePasswordlen();
    
})

//SCENARIO #1
test.only('Validate Booking url without login', async ({page}) => {

    const poModel = new POModel(page);
    const loginPage = poModel.getLoginPage();

    await loginPage.goToLoginPage();
    await loginPage.goToBooking();
    await loginPage.validateLoginURL();
    await loginPage.validateLoginElements();
})