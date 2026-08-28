import { prisma } from "./lib/prisma";
import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient
} from "./patients";
import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor
} from "./doctors";
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment
} from "./appointments";

async function runTests(): Promise<void> {
  console.log("========================================");
  console.log("   HOSPITAL APPOINTMENT API TEST SUITE  ");
  console.log("========================================\n");

  // ==========================================
  // PATIENT TESTS
  // ==========================================
  console.log("=== PATIENT TESTS ===");

  console.log("createPatient:");
  const newPatient = await createPatient({
    firstName: "Samuel",
    lastName: "Jackson",
    email: `samuel.jackson.${Date.now()}@example.com`,
    phoneNumber: "555-4001",
    dateOfBirth: new Date("1975-12-21"),
    gender: "Male"
  });
  console.log(JSON.stringify(newPatient, null, 2));

  console.log("\ngetPatient:");
  const fetchedPatient = await getPatient(newPatient.id);
  console.log(JSON.stringify(fetchedPatient, null, 2));

  console.log("\nsearchPatients:");
  const searchResults = await searchPatients("Samuel");
  console.log(`Found ${searchResults.length} patient(s):`);
  console.log(JSON.stringify(searchResults, null, 2));

  console.log("\nupdatePatientPhone:");
  const updatedPatient = await updatePatientPhone(newPatient.id, "555-9999");
  console.log(JSON.stringify(updatedPatient, null, 2));

  console.log("\ndeletePatient:");
  const deletedPatient = await deletePatient(newPatient.id);
  console.log(`Deleted patient ID ${deletedPatient.id} (${deletedPatient.firstName} ${deletedPatient.lastName})`);

  // ==========================================
  // DOCTOR TESTS
  // ==========================================
  console.log("\n=== DOCTOR TESTS ===");

  console.log("createDoctor:");
  const newDoctor = await createDoctor({
    firstName: "Gregory",
    lastName: "House",
    specialty: "Diagnostic Medicine",
    email: `gregory.house.${Date.now()}@hospital.com`,
    phoneNumber: "555-7001"
  });
  console.log(JSON.stringify(newDoctor, null, 2));

  console.log("\ngetDoctor:");
  const fetchedDoctor = await getDoctor(newDoctor.id);
  console.log(JSON.stringify(fetchedDoctor, null, 2));

  console.log("\nlistDoctorsBySpecialty:");
  const cardiologyDoctors = await listDoctorsBySpecialty("Cardiology");
  console.log(`Found ${cardiologyDoctors.length} Cardiology doctor(s):`);
  console.log(JSON.stringify(cardiologyDoctors, null, 2));

  console.log("\ndeleteDoctor:");
  const deletedDoctor = await deleteDoctor(newDoctor.id);
  console.log(`Deleted doctor ID ${deletedDoctor.id} (Dr. ${deletedDoctor.firstName} ${deletedDoctor.lastName})`);

  // ==========================================
  // APPOINTMENT TESTS
  // ==========================================
  console.log("\n=== APPOINTMENT TESTS ===");

  // Retrieve an existing patient and doctor for appointment tests
  const existingPatient = await prisma.patient.findFirstOrThrow();
  const existingDoctor = await prisma.doctor.findFirstOrThrow();

  console.log("bookAppointment:");
  const appointmentDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000); // 3 days from now
  const bookedAppt = await bookAppointment({
    patientId: existingPatient.id,
    doctorId: existingDoctor.id,
    appointmentDate,
    status: "SCHEDULED",
    notes: "Specialist consultation follow-up"
  });
  console.log(JSON.stringify(bookedAppt, null, 2));

  console.log("\ngetAppointmentFull:");
  const fullAppt = await getAppointmentFull(bookedAppt.id);
  console.log(JSON.stringify(fullAppt, null, 2));

  console.log("\ngetDoctorUpcomingAppointments:");
  const upcomingAppts = await getDoctorUpcomingAppointments(existingDoctor.id);
  console.log(`Found ${upcomingAppts.length} upcoming appointment(s) for Doctor ID ${existingDoctor.id}:`);
  console.log(JSON.stringify(upcomingAppts, null, 2));

  console.log("\nsetAppointmentStatus:");
  const updatedApptStatus = await setAppointmentStatus(bookedAppt.id, "CONFIRMED");
  console.log(JSON.stringify(updatedApptStatus, null, 2));

  console.log("\ncancelAllPatientAppointments:");
  const cancelResult = await cancelAllPatientAppointments(existingPatient.id);
  console.log(`Cancelled ${cancelResult.count} appointment(s) for Patient ID ${existingPatient.id}`);

  console.log("\ndeleteAppointment:");
  const deletedAppt = await deleteAppointment(bookedAppt.id);
  console.log(`Deleted appointment ID ${deletedAppt.id} successfully`);

  console.log("\n========================================");
  console.log("     ALL CRUD OPERATIONS COMPLETED      ");
  console.log("========================================");
}

runTests()
  .catch((e) => {
    console.error("Test execution failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
