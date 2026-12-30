
class EventsDetailsPage {

    constructor (page){

        this.page = page;
        this.addCount = page.locator('button').filter({ hasText: '+' });
        this.substractCount = page.locator('button').filter({ hasText: '-' });
        this.customerName = page.locator('#customerName');
        this.customerEmail = page.locator('#customer-email');
        this.customerPhone = page.locator('#phone');
        this.total = page.locator("span[class='text-indigo-700']");
        this.confirmBooking = page.locator('#confirm-booking');
        this.bookingConfirmed = page.locator("h3[class*='text-xl']");
        this.totalConfirm = page.locator("span[class*='font-medium text-gray-900']").last();
        this.addBookingDetails = page.locator("[class *= 'lg:sticky lg:top-24 bg-white']");
        this.viewBookings = page.locator("button:has-text('View My Bookings')");

    }

    //Wait for events Details page to load
    async waitForLoadEventsDetail(){
        await this.addBookingDetails.waitFor({ state : 'visible'});
    }

    //Fill in details for an event
    async fillEventsDetails(bookingDataSet){
        await this.addCount.waitFor({ state: 'visible' });
        for(let i = 1; i< bookingDataSet.tickets; i++){
         await this.addCount.click();  //add one more qty so qty now is 2
        }
        await this.customerName.fill(bookingDataSet.customerName);
        await this.customerEmail.fill(bookingDataSet.customerEmail);
        await this.customerPhone.fill(bookingDataSet.customerPhone);
        await this.confirmBooking.click();

    }



    //Click View My Booking
    async viewBookingClick(){
        await this.viewBookings.waitFor({ state : 'visible'});
         await this.viewBookings.click();
    }


}

module.exports = { EventsDetailsPage };