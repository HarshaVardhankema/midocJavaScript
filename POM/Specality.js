const { expect } = require("@playwright/test");


class Specality {

    constructor(page) {
        this.page = page;
        this.cardiologist = page.locator('.css-ytxh3i').first();
        this.continuecardiobutton = page.getByRole('button', { name: 'Continue' });

        

    }

    async spec() {
        await this.cardiologist.click();
        await expect(this.cardiologist).toBeVisible();
        await this.continuecardiobutton.click();
        
        //
       

    }

}

module.exports = Specality;