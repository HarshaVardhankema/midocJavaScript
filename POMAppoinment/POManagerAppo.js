const PatientLogin = require("./PatientLogin");
const Password = require("./Password");
const Homepage = require("./HomePage");
const BookAppoinment = require("./BookAppoinment");
const BookingSuccessful = require("./BookingSuccessful");
const NaviDoctor = require("./NaviDoctor");
const HomeDoc = require("./HomeDoc");
const visits = require("./Visit");




class POManagerAppo {
  constructor(page, context) {
    this.page = page;
    this.context = context;

    // Patient side
    this.patientLogin = new PatientLogin(page);
    this.password = new Password(page);
    this.homepage = new Homepage(page);
    this.bookAppoinment = new BookAppoinment(page);
    this.bookingSuccessful = new BookingSuccessful(page);
    this.NaviDoctor = new NaviDoctor(page);
    this.HomeDoc = new HomeDoc(page);
    this.visits = new visits(page);

    // Doctor side
    this.naviDoctor = null; // initialize later when new tab opens
  }

  getPatientLogin() {
    return this.patientLogin;
  }
  getPassword() {
    return this.password;
  }
  getHomepage() {
    return this.homepage;
  }
  getBookAppoinment() {
    return this.bookAppoinment;
  }
  getBookingSuccessful() {
    return this.bookingSuccessful;
  }
  

  async openDoctorApp() {
    const doctorPage = await this.context.newPage();
    await doctorPage.goto("https://midoc-provider-dev.azurewebsites.net/login");
    this.naviDoctor = new NaviDoctor(doctorPage);
    return this.naviDoctor;
  }

  getNaviDoctor() {
    return this.naviDoctor;
  }
  
  getHomeDoc() {
    return this.HomeDoc;
  }
  getVisits(){
    return this.visits;
  }
}

module.exports = POManagerAppo;



