
class EventsDetailsPage {

    constructor (page){

        this.page = page;
        this.addCount = page.locator('button').filter({ hasText: '+' });
        this.substractCount = page.locator('button').filter({ hasText: '-' });
        this.customerName = page.locatpr('#customerName');
        this.customerEmail = page.locatpr('#customer-email');
        this.customerPhone = page.locatpr('#phone');
        this.total = page.locator("span[class='text-indigo-700']");
        this.confirmBooking = page.locator('#confirm-booking');
        this.bookingConfirmed = page.locator("h3[class*='text-xl']");
        this.totalConfirm = page.locator("span[class*='font-medium text-gray-900']").last();
        

    }
}