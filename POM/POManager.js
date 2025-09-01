const DoctorSignIn = require("./DoctorSign");
const PersonalDetails = require("./PersonalDetails");
const ProfessionalDetails = require("./ProfessionalDetails");
const Specality = require("./Specality");
const Subscription = require("./Subscription");
const UploadDocuments = require("./uploaddoc");
const Homepage = require("./Home");
const profile = require("../POM/Profile");

class POManager {
  constructor(page) {
    this.page = page;
    this.doctorSignIn = new DoctorSignIn(page);
    this.PersonalDetails = new PersonalDetails(page);
    this.ProfessionalDetails = new ProfessionalDetails(page);
    this.Specality = new Specality(page);
    this.UploadDocuments = new UploadDocuments(page);
    this.Subscription = new Subscription(page);
    this.Homepage = new Homepage(page);
    this.profile = new profile(page);
  }

  getDoctorSignIn() {
    return this.doctorSignIn;
  }

  getPersonalDetails() {
    return this.PersonalDetails;
  }

  getProfessionalDetails() {
    return this.ProfessionalDetails;
  }

  getSpecality() {
    return this.Specality;
  }

  getuploaddoc() {
    return this.UploadDocuments;
  }

  getSubscription() {
    return this.Subscription;
  }
  getHomepage(){
    return this.Homepage;
  }

  getProfile(){

    return this.profile;

  }

}

module.exports = POManager;
