const { expect } = require("@playwright/test");

class HomeDoc {
    constructor(page) {
        this.page = page;
      //  this.AcceptVisit = page.locator('.chakra-button.css-1m09lsl').first();
       // this.startVisit = page.getByRole('button', { name: 'Start visit' }).nth(1);
    }

    async AcceptTheVisit() {
       // await this.AcceptVisit.waitFor({ state: 'visible' }); 
      //  await this.AcceptVisit.click();
     //   await this.page.reload();
      //  await expect(this.startVisit).toBeVisible();
    }
}

module.exports = HomeDoc;
