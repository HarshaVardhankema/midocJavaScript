
class PersonalDetails
{
    constructor(page)
    {
        this.page = page;
        this.firstname = page.locator(".chakra-input.css-rlygj7").first();
        this.lastnmae = page.locator(".chakra-input.css-oj3rkf").first();
        this.gender = page.locator("#gender").first();
        this.Female = page.locator(".chakra-menu__menuitem.css-jax8ii").nth(1);
        this.DOB = page.getByPlaceholder("Date of Birth").first();
        this.year = page.locator("select[name='years']");
        this.month = page.locator("select[name='months']");
        this.day = page.locator("button[name='day']").nth(20);
        this.MobileNum =  page.getByPlaceholder("Phone number*").first();
        this.Email = page.locator("//input[@type='Email']").first();
        this.Password = page.locator("//input[@type='password']").first();
        this.continue = page.locator("#submitButton").first();
        

    }

    async fillDetails(FirstName, LastName, MobileNum, Email, Password)
    {
        await this.firstname.fill(FirstName);
        await this.lastnmae.fill(LastName);
        await this.gender.click();
        await this.Female.click();
        await this.DOB.click();
        await this.year.selectOption("1980");
        await this.month.selectOption("4");
        await this.day.click();
        await this.MobileNum.fill(MobileNum);
        await this.Email.fill(Email);
        await this.Password.fill(Password);
        await this.continue.click();
       










    }
}

module.exports= PersonalDetails;