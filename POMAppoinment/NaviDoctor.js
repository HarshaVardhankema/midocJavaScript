class NaviDoctor {

    constructor(page) {
        this.page = page;
        this.DocEmail = page.locator('.chakra-input.css-rlygj7').first();
        this.DocPassword = page.locator('.chakra-input.css-efg1n9').first();
        this.continue =page.locator('.chakra-button.css-1gt1si2').first();
    }

    async DoctorLogin(Email, Password) {

        await this.DocEmail.fill(Email);
        await this.DocPassword.fill(Password);
        await this.continue.click();


    }

}
module.exports = NaviDoctor;