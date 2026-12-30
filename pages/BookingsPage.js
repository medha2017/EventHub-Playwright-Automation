

const {expect} = require('@playwright/test')
class BookingsPage{

    constructor(page){
        this.page = page;
        this.bookingCards = page.locator("#booking-card");
        this.detailRef = page.locator('h3');
        //this.detailsHeader = page.locator('h1:has-text("Dilli Diwali Mela")');
        //this.detailsCards = page.locator("[class*='shadow-sm p-6']")
        this.detailsCards = page.locator('div.space-y-4').locator('div'); //diff cards on Details page
        this.bookings = page.locator("#nav-bookings");
        this.span = page.locator('span');
        this.checkRefundButton = page.locator("#check-refund-btn"); 
        this.cancelPopup = page.locator("[class='px-6 py-5']");    
        this.cancel = page.locator('#confirm-dialog-yes');

    }

    async navigateToBookings(){
        await this.bookings.click();
        await this.bookingCards.first().waitFor({ state: 'visible' });
    }

    //As per scenario 3 - 2 elements are verified - title and ticket qty
    async getBookingCardDetails(bookingDataSet){

        
        const bookingCard = this.bookingCards.filter({ hasText: bookingDataSet.title });
        console.log("Booking Card: ",bookingCard);
        
        await expect(bookingCard).toBeVisible();
       
        const ticketCount = bookingCard.locator('span').filter({ hasText: bookingDataSet.ticketQty })
        //const ticketCount = this.span.filter({ hasText: bookingDataSet.ticketQty }).first();
        console.log(ticketCount);
        await expect(ticketCount).toBeVisible();
       
    }

    // Click View Details on the card
    async clickViewTicketDetails(bookingDataSet){

        const bookingCard = this.bookingCards.filter({ hasText: bookingDataSet.title });
        bookingCard.locator('button').filter({ hasText : 'View Details' }).click(); //Click View Details
        await this.detailsCards.first().waitFor({ state: 'visible' });
    }

    // Click Cancel Event on the card
    async clickCancelEvents(bookingDataSet){

        const bookingCard = this.bookingCards.filter({ hasText: bookingDataSet.title });
        await bookingCard.locator('button').filter({ hasText : 'Cancel Booking' }).click();
        await this.cancelPopup.waitFor({ state: 'visible' });
        await this.cancel.click();
    }

    //Validate Aftercancel eventbooking not on page
    async getCancelBookingCardDetails(bookingDataSet){
        const bookingCard = this.bookingCards.filter({ hasText: bookingDataSet.title });
        await expect(bookingCard).toBeHidden();
        
       
    }


    async validateTicketDetails(bookingDataSet){
        //Reference Validate
         
        //await this.detailRef.waitFor({ state: 'visible' });
        //const eventHeader = this.page.locator('h1:has-text(bookingDataSet.title)')
        const eventHeader = this.page.getByRole('heading', { name: bookingDataSet.title });
        console.log("h1 content: ", await eventHeader.textContent({ timeout: 10000 }));
        //expect(await this.eventHeader.textContent()).toEqual(bookingDataSet.title);

        //Customer Email validate
        const card = this.detailsCards.filter({ hasText: 'Customer Details' });
        const customerEmail = card.locator('span').filter({ hasText: bookingDataSet.customerEmail});
        await expect(customerEmail).toBeVisible();

        //Validate total paid
        const paid = this.detailsCards.filter({ hasText: 'Payment Summary' });
        const totalPaid = paid.locator('span').last();
        await expect(totalPaid).toBeVisible();
        expect(await totalPaid.textContent()).toEqual(bookingDataSet.totalPaid);
    }

    async checkRefund(bookingDataSet){
        const refund = this.detailsCards.filter({ hasText: 'Refund' }).locator('#refund-result span');
        await this.checkRefundButton.click();
        await expect(refund).toBeVisible({ timeout: 10000 });
        //console.log(refund.textContent());
        await expect(refund).toHaveText(
            'Not eligible for refund. Group bookings (2 tickets) are non-refundable.' 
            ,{ timeout: 10000 }
        );
        //locator('span').filter({ hasText: 'Not eligible for refund. Group bookings (2 tickets) are non-refundable.'});

    }
}

module.exports = { BookingsPage };