const { afterEach } = require("node:test");

class ProfessionalDetails {
    constructor(page) {
        this.page = page;
        
        
        this.Degree =  page.getByRole('button', { name: 'Degree*' });
        this.Degreeoptions = page.locator(".chakra-checkbox__control.css-1fnocdi").first();
        this.Submit = page.getByText("Update Degree").nth(1);
        this.Yearsexperience = page.locator(".chakra-input.css-f528jk").first();
        this.yearsoptions = page.locator("//button[@type='button']").nth(5);
        this.hospitalName = page.locator(".chakra-input.css-rlygj7").nth(0);
        this.continue = page.locator(".chakra-button.css-dn6flb").first();




    }

    async prodetails() {

      
        
        await this.Degree.click();
        await this.Degreeoptions.click();
        await this.Submit.click();
        await this.Yearsexperience.click();
        await this.yearsoptions.click();
        await this.hospitalName.fill("Zen Hospital");
        await this.continue.click();





       
    }
}

module.exports = ProfessionalDetails;
