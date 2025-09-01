// Doctorsignn.spec.js
const { test, expect } = require("@playwright/test");
const POManager = require("../POM/POManager");
import Doctor from "../utlies/Doctor.json";

test("DoctorSignIn", async ({ page }) => {
  //Part 1 
  const poManager = new POManager(page);
  const doctorSignIn = poManager.getDoctorSignIn();
  const personalDetails = poManager.getPersonalDetails();
  const ProfessionalDetails = poManager.getProfessionalDetails();
  const Specality = poManager.getSpecality();
  const uploadDocs = poManager.getuploaddoc();
  const Subscription = poManager.getSubscription();
  const Homepage = poManager.getHomepage();
  const Profile = poManager.getProfile();



 


  // Part 2 
  await doctorSignIn.goto();
  await doctorSignIn.signbutton();
  await personalDetails.fillDetails(Doctor.FirstName, Doctor.LastName, Doctor.MobileNum, Doctor.Email, Doctor.Password);
  await ProfessionalDetails.prodetails();
  await Specality.spec();
  await uploadDocs.uploadfile();
  await Subscription.Standard();
  await Homepage.NavigateToHomepage(Doctor.Email, Doctor.Password);
  await Profile.profileDetails();

  
  

  

});
