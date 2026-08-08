import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients";

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments";

import { prisma } from "./lib/prisma";

async function main() {
  console.log("=== PATIENT TESTS ===");

  const patient = await createPatient(
    "Test Patient",
    `test-${Date.now()}@example.com`,
    "555-9999",
    new Date("1995-06-15")
  );

  console.log("1. Created patient:", patient);

  const foundPatient = await getPatient(patient.id);
  console.log("2. Get patient:", foundPatient);

  const searchedPatients = await searchPatients("Test");
  console.log("3. Search patients:", searchedPatients);

  const updatedPatient = await updatePatientPhone(
    patient.id,
    "555-8888"
  );

  console.log("4. Updated patient phone:", updatedPatient);

  console.log("=== DOCTOR TESTS ===");

  const doctor = await createDoctor(
    "Dr. Test Doctor",
    "Cardiology",
    `doctor-${Date.now()}@example.com`
  );

  console.log("5. Created doctor:", doctor);

  const foundDoctor = await getDoctor(doctor.id);
  console.log("6. Get doctor:", foundDoctor);

  const cardiologists = await listDoctorsBySpecialty(
    "Cardiology"
  );

  console.log("7. Doctors by specialty:", cardiologists);

  console.log("=== APPOINTMENT TESTS ===");

  const appointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2027-02-15T10:00:00"),
    "Test appointment"
  );

  console.log("8. Booked appointment:", appointment);

  const fullAppointment = await getAppointmentFull(
    appointment.id
  );

  console.log("9. Full appointment:", fullAppointment);

  const upcomingAppointments =
    await getDoctorUpcomingAppointments(doctor.id);

  console.log(
    "10. Doctor upcoming appointments:",
    upcomingAppointments
  );

  const updatedAppointment = await setAppointmentStatus(
    appointment.id,
    "confirmed"
  );

  console.log(
    "11. Updated appointment status:",
    updatedAppointment
  );

  const cancelledAppointments =
    await cancelAllPatientAppointments(patient.id);

  console.log(
    "12. Cancelled patient appointments:",
    cancelledAppointments
  );

  // Delete the appointment created by the test.
  // This demonstrates deleteAppointment.
  await deleteAppointment(appointment.id);

  console.log("13. Deleted appointment:", appointment.id);

  // Clean up the test doctor and patient.
  await deleteDoctor(doctor.id);

  console.log("14. Deleted doctor:", doctor.id);

  await deletePatient(patient.id);

  console.log("15. Deleted patient:", patient.id);

  console.log("=== ALL TESTS COMPLETED ===");
}

main()
  .catch((error) => {
    console.error("TEST FAILED:");
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

  