const { expect } = require("allure-playwright");

class Homepage {

    constructor(page){

        this.page = page;
        this.appointment =  page.locator('a[href="/appointments"]');
    }

    async appointments()
    {

        await this.appointment.click();
        await expect(this.page).toHaveURL("https://midoc-patientapp-dev.azurewebsites.net/appointments");

    }
}

module.exports = Homepage;