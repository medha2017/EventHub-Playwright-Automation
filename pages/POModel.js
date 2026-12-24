
const {LoginPage} = require('./LoginPage');
const {DashboardPage} = require('./DashboardPage');
const {EventsPage} = require('./EventsPage');
const {BookingsPage} = require('./BookingsPage');

class POModel {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.eventsPage = new EventsPage(page);
        this.bookingsPage = new BookingsPage(page);
    }  
    
    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getEventsPage() {
        return this.eventsPage;
    }

    getBookingsPage() {
        return this.bookingsPage;

    }


}

module.exports = { POModel };
