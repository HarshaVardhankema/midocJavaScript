class Password {
    constructor (page) {
        this.page = page;
        this.password = page.locator(".chakra-input.css-1rsaweq");
        this.continue = page.locator(".chakra-button.css-12kaf87");
        
    }

    async Password()
    {
        await this.password.fill("midoc123");
        await this.continue.click();
    }
}
module.exports = Password;