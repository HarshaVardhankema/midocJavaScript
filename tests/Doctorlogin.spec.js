import { test, expect } from "@playwright/test"; 
import POManagerDoc from "../POMDoctor/POManagerDoc";
import Doctor from "../utlies/Doctor.json";
import LoginPage from "../POMDoctor/LoginPage";


test("DoctorLogin", async ({ page }) => {

    //part 1 
  const poManager = new POManagerDoc(page);
  const loginPage = poManager.getLoginPage();
  const Doctorprofile = poManager.getDoctorprofile();
  const Availability = poManager.getAvailability();


  //part 2 

  await loginPage.doLogin(Doctor.Email, Doctor.Password);
  await Doctorprofile.profileDetails();
  await Availability.Time();

  

  
});
