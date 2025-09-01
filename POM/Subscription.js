const { expect } = require("allure-playwright");
const { time } = require("console");


class Subscription {
    constructor(page) {
        this.page = page;
        this.continuebutton = page.locator('#submitButton').nth(0);

            }

    async Standard() {

       
       await this.continuebutton.click();
       await expect(this.continuebutton).toBeVisible();
       
       
    }

}

module.exports = Subscription;