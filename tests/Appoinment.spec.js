import { test, expect } from "@playwright/test";
const POManagerAppo = require("../POMAppoinment/POManagerAppo"); 
import Appo from "../utlies/Appo.json";

test("Appointment booking flow", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  // part 1: create POM manager
  const poManager = new POManagerAppo(page, context);

  // patient-side objects
  const patientLogin = poManager.getPatientLogin();
  const password = poManager.getPassword();
  const homepage = poManager.getHomepage();
  const BookAppoinment = poManager.getBookAppoinment();
  const BookingSuccessful = poManager.getBookingSuccessful();

  // ✅ Step 1: Patient booking flow
  await patientLogin.StepOne();
  await password.Password();
  await homepage.appointments();
  await BookAppoinment.NaviBookAppoinment();
  await BookingSuccessful.BookingCompleted();

  // ✅ Step 2: Doctor login (open new tab)
  const naviDoctor = await poManager.openDoctorApp();
  await naviDoctor.DoctorLogin(Appo.DocEmail, Appo.DocPassword);

  // ✅ Step 3: Now doctor accepts and starts visit
  const HomeDoc = poManager.getHomeDoc();
  const visit = poManager.getVisits();

  await HomeDoc.AcceptTheVisit();
  await visit.StartVisit();
});
