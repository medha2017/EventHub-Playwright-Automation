

const {test, expect} = require('@playwright/test')
const {POModel} = require('../pages/POModel');
const loginDataSet = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const eventsDataSet = JSON.parse(JSON.stringify(require("../utils/eventsTestData.json")));


//SCENARIO #2
test('Validate Events Page', async({page}) => {
    const poModel = new POModel(page);
    const eventsPage = poModel.getEventsPage();
    const loginPage = poModel.getLoginPage();
    let count = 0;
     

    //This code needs to be converted to API to avaoid redundancy for logins
    await loginPage.goToLoginPage();
    await loginPage.validateLogin(loginDataSet[0].username,loginDataSet[0].password);
    
    await eventsPage.navigateToEvents();

    //Validate Categories and Cities Dropdown list
    const actual = await eventsPage.getDropdownValues();
    console.log(actual.categoryValues);
    console.log(actual.cityValues);
    expect(actual.categoryValues).toEqual(eventsDataSet.categoryValues);
    expect(actual.cityValues).toEqual(eventsDataSet.cityValues);

    //Validate Search Event String
    await eventsPage.resetFilters();
    count = await eventsPage.fillSearchEvent("Mela");
    const events = await eventsPage.valiateEventsOnPage(count);
    console.log("seach Filter events ",events);
    expect(events.length).toBe(1);
    expect(events).toEqual(["Dilli Diwali Mela"]);

    //Validate Category Selection event display
    await eventsPage.resetFilters();
    count = 0;
    
    console.log("Events array ", events)
    count = await eventsPage.selectAllCategories("Concert");
    const categoryEvents = await eventsPage.valiateEventsOnPage(count);
    console.log("Category Events" ,categoryEvents);
    // expect(categoryEvents.length).toBe(1);
    // expect(categoryEvents).toEqual(["Hollywood Monsoon Night — Los Angeles"]);
    //console.log(eventsPage.eventCard.first().locator('span').first().textContent());

    //Validate City  Selection event display
    await eventsPage.resetFilters();
    count = 0;
    
    console.log("Events array ", events)
    count = await eventsPage.selectAllCities("Hyderabad");
    const cityEvents = await eventsPage.valiateEventsOnPage(count);
    console.log("City Events" , cityEvents);
    //expect(cityEvents.length).toBe(1);
    //.expect(cityEvents).toEqual(["World Tech Summit"]);
    //...............console.log(eventsPage.eventCard.first().locator('span').first().textContent());


   

})