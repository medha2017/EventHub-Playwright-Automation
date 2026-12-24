

const {test, expect} = require('@playwright/test')
const {POModel} = require('../pages/POModel');
const {BookingsPage} = require('../pages/BookingsPage');
const loginDataSet = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const bookingDataSet = JSON.parse(JSON.stringify(require("../utils/bookingTestData.json")));


test('Validate Events Page', async({page}) => {
    const poModel = new POModel(page);
    const eventsPage = poModel.getEventsPage();
    const loginPage = poModel.getLoginPage();
    const bookingsPage = poModel.getBookingsPage();
    let count = 0;
     

    //This code needs to be converted to API to avaoid redundancy for logins
    await loginPage.goToLoginPage();
    await loginPage.validateLogin(loginDataSet[0].username,loginDataSet[0].password);
    
    await bookingsPage.navigateToBookings(); //Click My Bookings

    await bookingsPage.getBookingCardDetails(bookingDataSet); //Verify Title and ticketqty

    await bookingsPage.clickViewTicketDetails(bookingDataSet); //Click View Details on the card
    
    await bookingsPage.validateTicketDetails(bookingDataSet); //Validate Ticket Details on the card in Details section

    await bookingsPage.checkRefund(bookingDataSet); //Validate refund text

    



})