const { expect } = require("@playwright/test");

// DoctorSign.js
class DoctorSignIn {

  constructor(page) {
    this.page = page;
    this.signinbutton = page.locator("//button[text()='Signup now']").first();
  }

  async goto() {
    await this.page.goto("https://midoc-provider-dev.azurewebsites.net/login");
  }

  async signbutton() {
    await this.signinbutton.click();
  }
}

module.exports = DoctorSignIn;
