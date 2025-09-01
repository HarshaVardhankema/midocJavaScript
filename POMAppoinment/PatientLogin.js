class PatientLogin
{

    constructor(page)
    {
        this.page = page;
        this.email = page.locator(".chakra-input.css-dhzvz6");
        this.continue = page.locator(".chakra-button.css-12kaf87");


    }


    async StepOne()
    {
        await this.page.goto("https://midoc-patientapp-dev.azurewebsites.net/login");
        await this.email.fill("David@gmail.com");
        await this.continue.click();

    }
}

module.exports = PatientLogin;