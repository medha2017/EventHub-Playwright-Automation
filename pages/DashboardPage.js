

const {expect} = require('@playwright/test')
class DashboardPage{

    constructor(page){
        this.page = page;
        this.useremaildisplay = page.locator('#user-email-display');
        this.browseevents = page.locator('span');


        
//await page.locator('p:has-text("Invalid email or password")')

    }

     // should we do expect her eor in main function???
    //Valid Username password
    async validateuserEmailDisplay(email) {
       await expect(this.useremaildisplay).toHaveText(email);
  
    }

    
    

}

module.exports = {DashboardPage};

 