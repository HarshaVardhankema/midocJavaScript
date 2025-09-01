class Doctorprofile {
    constructor(page) {
        this.page = page;
        this.menuButton = this.page.locator('#menu-button-\\:rd\\:');
        // stable selector
        this.profileLink = page.getByRole('menuitem', { name: 'Camel salt' });


    }

    async profileDetails() {
        await this.menuButton.click();                
        await this.profileLink.click();                
        await this.page.waitForURL("**/doctorprofile");



    }

}

module.exports = Doctorprofile;