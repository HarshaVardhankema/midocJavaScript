const LoginPage = require("./LoginPage");
const Doctorprofile = require("./DoctorProfile");
const Availability = require("./Availability");

class POManagerDoc {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.Doctorprofile = new Doctorprofile(page);
    this.Availability = new Availability(page);
  }

  getLoginPage() {
    return this.loginPage;
  }
  getDoctorprofile() {
    return this.Doctorprofile;
  }
  getAvailability() {
    return this.Availability;
  }
}

module.exports = POManagerDoc;
