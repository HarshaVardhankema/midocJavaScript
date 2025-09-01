class BookAppoinment {

    constructor(page) {

        this.page = page
        this.cardiology = page.locator("//p[text()='Cardiology']").nth(2);
        this.searchBtn = page.locator('button.css-1uddaj').filter({ has: page.locator('img[src="/assets/imgs/search.png"]') });
        this.searchDoctor = page.locator('.chakra-input.css-xvhf0p');
        this.BookAppoi = page.locator('img[src="/assets/imgs/right-blue-arrow.png"]').first();
        this.Date = page.getByText('1').nth(1);
        this.continue = page.locator(".chakra-button.css-k6gnbm");
        this.timeslot = page.getByText('11:20');
        this.Chiefcomplaint = page.getByPlaceholder('Chief complaint');
        this.confirmBooking = page.locator(".chakra-button.css-k6gnbm");
        this.cash = page.getByRole('button', { name: 'Cash $50.00' }).first();
    }

    async NaviBookAppoinment() {
        await this.cardiology.click();
        await this.searchBtn.click();
        await this.searchDoctor.fill('Camel salt');
        await this.searchDoctor.press('Enter');
        await this.BookAppoi.click();
        await this.Date.click();
        await this.continue.click({timeout : 10000});
        await this.timeslot.click();
        await this.Chiefcomplaint.fill("fever");
        await this.confirmBooking.click();
        await this.cash.click();


        

    }
}
module.exports = BookAppoinment;