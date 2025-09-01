const { expect } = require("@playwright/test"); 

class Homepage {
    constructor(page) {
        this.page = page;
        this.email = page.locator(".chakra-input.css-rlygj7").first();
        this.password = page.locator(".chakra-input.css-efg1n9").first();
       this.continue = page.locator(".chakra-button.css-1gt1si2").first();

    }

    async NavigateToHomepage(Email, Password) {
        
     await this.page.goto('https://midoc-provider-dev.azurewebsites.net/login');
     await this.email.fill(Email);
     await this.password.fill(Password);
     await this.continue.click();


    }
}

module.exports = Homepage;
