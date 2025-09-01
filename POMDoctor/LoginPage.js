class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.locator(".chakra-input.css-rlygj7").first();
    this.password = page.locator(".chakra-input.css-efg1n9").first();
    this.continueBtn = page.locator(".chakra-button.css-1gt1si2").first(); // avoid reserved word
  }

  async doLogin(Email, Password) {   // renamed for clarity
    await this.page.goto("https://midoc-provider-dev.azurewebsites.net/login");
    await this.email.fill(Email);
    await this.password.fill(Password);
    await this.continueBtn.click();
  }
}

module.exports = LoginPage;
