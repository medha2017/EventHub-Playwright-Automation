
class EventsPage{

    constructor(page){

        this.page = page;
        this.events = page.locator('#nav-events');
        this.searchEvents = page.getByPlaceholder('Search events, venues…');
        
        this.dropdowns = page.locator('select');
        this.eventCard = page.locator('#event-card');
        this.bookNow = page.locator('#book-now-btn');
        
       
    }

    // this.dropdowns.nth(0) selects the first <select> element.
    // .locator('option') locates all its <option> elements.
    // .evaluateAll(...) runs the callback on those options in the browser.
    // options.map(option => option.value) makes an array of each option’s value.
    // await waits for Playwright to return that array.
    async getDropdownValues() {
        const categoryValues = await this.dropdowns.nth(0).locator('option').evaluateAll(
            options => options.map(option => option.value)
        );
        const cityValues = await this.dropdowns.nth(1).locator('option').evaluateAll(
            options => options.map(option => option.value)
        );

        return { categoryValues, cityValues };
    }

    async navigateToEvents(){
        await this.events.click();
        await this.searchEvents.waitFor({ state: 'visible' });
    }
    
    //Search Event using a string
    async fillSearchEvent(eventString){
        //await this.searchEvents.fill(eventString);
        await this.searchEvents.pressSequentially(eventString, { delay: 500 })
        await this.eventCard.first().waitFor({ state: 'visible' });
        const eventCount = await this.eventCard.count();
        return eventCount; 
    }

    //Reset Filter
    async resetFilters() {
        await this.searchEvents.clear();
        await this.dropdowns.nth(0).selectOption('');
        await this.dropdowns.nth(1).selectOption('');
        await this.eventCard.first().waitFor({ state: 'visible' });
    }

    //Click Booknow
    async clickBookNow(bookingDataSet){
        const card = this.eventCard.filter({ hasText: bookingDataSet.title });
        const bookNow = card.getByTestId('book-now-btn');

        await bookNow.evaluate(el =>
        el.scrollIntoView({ block: 'center', inline: 'nearest' })
        );
        await this.bookNow.click();
        
    }


    //Get Events displayed on the page 
    async valiateEventsOnPage(count){
        
        const eventName = [];

        for(let i=0; i < count; i++)
        {
         eventName.push(await this.eventCard.nth(i).locator('h3').textContent());
        
        }
        console.log("inside method", eventName);
        return eventName;
    }

    //Select All Categories
    async selectAllCategories(category){
        await this.dropdowns.nth(0).selectOption(category);
        await this.eventCard.last().waitFor({ state: 'visible' });
        const eventCount = await this.eventCard.count();
        return eventCount; 
    }

    //Select All City
    async selectAllCities(city){
        await this.dropdowns.nth(1).selectOption(city);
        await this.eventCard.first().waitFor({ state: 'visible' });
        const eventCount = await this.eventCard.count();
        return eventCount; 
    }
}

module.exports = {EventsPage};

