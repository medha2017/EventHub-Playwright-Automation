

const {test, expect} = require('@playwright/test')
const {POModel} = require('../pages/POModel');
//const {BookingsPage} = require('../pages/BookingsPage');
const loginDataSet = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const bookingDataSet = JSON.parse(JSON.stringify(require("../utils/bookingTestData.json")));


test('Validate Events Page', async({page}) => {
    const poModel = new POModel(page);
    const eventsPage = poModel.getEventsPage();
    const eventsDetailsPage = poModel.getEventsDetailsPage();
    const loginPage = poModel.getLoginPage();
    const bookingsPage = poModel.getBookingsPage();
    let count = 0;
     

    //This code needs to be converted to API to avaoid redundancy for logins
    await loginPage.goToLoginPage();
    await loginPage.validateLogin(loginDataSet[0].username,loginDataSet[0].password);
    
    
    //Select and Add Booking event

    await eventsPage.navigateToEvents();
    //Search Event String "Mela"
    await eventsPage.resetFilters();
    count = await eventsPage.fillSearchEvent("Mela");
    const events = await eventsPage.valiateEventsOnPage(count);
    console.log("seach Filter events ",events);

    //Click book now on events page and then wait for events detail page to load

    await eventsPage.clickBookNow(bookingDataSet); 
    //await eventsDetailsPage.waitForLoadEventsDetail();

    //Fill in Event Details
    await eventsDetailsPage.fillEventsDetails(bookingDataSet);  


    //Click View booking
    await eventsDetailsPage.viewBookingClick();




    // Validate Booking
    await bookingsPage.navigateToBookings(); //Click My Bookings

    await bookingsPage.getBookingCardDetails(bookingDataSet); //Verify Title and ticketqty

    await bookingsPage.clickViewTicketDetails(bookingDataSet); //Click View Details on the card
    
    await bookingsPage.validateTicketDetails(bookingDataSet); //Validate Ticket Details on the card in Details section

    await bookingsPage.checkRefund(bookingDataSet); //Validate refund text

    
    //Validate Cancel events
    await bookingsPage.navigateToBookings(); //Click My Bookings
    await bookingsPage.clickCancelEvents(bookingDataSet);
    await bookingsPage.getCancelBookingCardDetails(bookingDataSet);



    



})