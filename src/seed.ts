import { prisma } from "./lib/prisma";

export async function seed(): Promise<void> {
  console.log("Starting database seeding...");

  // Clean existing data in reverse order of foreign key dependencies
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();

  console.log("Cleared existing data.");

  // Seed Doctors
  const doctor1 = await prisma.doctor.create({
    data: {
      firstName: "Sarah",
      lastName: "Jenkins",
      specialty: "Cardiology",
      email: "sarah.jenkins@hospital.com",
      phoneNumber: "555-0101"
    }
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      firstName: "Michael",
      lastName: "Chang",
      specialty: "Neurology",
      email: "michael.chang@hospital.com",
      phoneNumber: "555-0102"
    }
  });

  const doctor3 = await prisma.doctor.create({
    data: {
      firstName: "Emily",
      lastName: "Rodriguez",
      specialty: "Pediatrics",
      email: "emily.rodriguez@hospital.com",
      phoneNumber: "555-0103"
    }
  });

  const doctor4 = await prisma.doctor.create({
    data: {
      firstName: "James",
      lastName: "Wilson",
      specialty: "Cardiology",
      email: "james.wilson@hospital.com",
      phoneNumber: "555-0104"
    }
  });

  console.log(`Created 4 doctors: ID [${doctor1.id}, ${doctor2.id}, ${doctor3.id}, ${doctor4.id}]`);

  // Seed Patients
  const patient1 = await prisma.patient.create({
    data: {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@email.com",
      phoneNumber: "555-1001",
      dateOfBirth: new Date("1985-04-12"),
      gender: "Male"
    }
  });

  const patient2 = await prisma.patient.create({
    data: {
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@email.com",
      phoneNumber: "555-1002",
      dateOfBirth: new Date("1990-08-23"),
      gender: "Female"
    }
  });

  const patient3 = await prisma.patient.create({
    data: {
      firstName: "Robert",
      lastName: "Johnson",
      email: "robert.johnson@email.com",
      phoneNumber: "555-1003",
      dateOfBirth: new Date("1978-11-05"),
      gender: "Male"
    }
  });

  const patient4 = await prisma.patient.create({
    data: {
      firstName: "Alice",
      lastName: "Williams",
      email: "alice.williams@email.com",
      phoneNumber: "555-1004",
      dateOfBirth: new Date("1995-02-17"),
      gender: "Female"
    }
  });

  console.log(`Created 4 patients: ID [${patient1.id}, ${patient2.id}, ${patient3.id}, ${patient4.id}]`);

  // Seed Appointments
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const inTwoWeeks = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const appt1 = await prisma.appointment.create({
    data: {
      patientId: patient1.id,
      doctorId: doctor1.id,
      appointmentDate: tomorrow,
      status: "SCHEDULED",
      notes: "Annual cardiovascular checkup"
    }
  });

  const appt2 = await prisma.appointment.create({
    data: {
      patientId: patient2.id,
      doctorId: doctor1.id,
      appointmentDate: nextWeek,
      status: "SCHEDULED",
      notes: "Follow-up consultation for blood pressure"
    }
  });

  const appt3 = await prisma.appointment.create({
    data: {
      patientId: patient3.id,
      doctorId: doctor2.id,
      appointmentDate: inTwoWeeks,
      status: "SCHEDULED",
      notes: "Migraine consultation"
    }
  });

  const appt4 = await prisma.appointment.create({
    data: {
      patientId: patient2.id,
      doctorId: doctor3.id,
      appointmentDate: yesterday,
      status: "COMPLETED",
      notes: "General pediatric follow-up completed"
    }
  });

  const appt5 = await prisma.appointment.create({
    data: {
      patientId: patient4.id,
      doctorId: doctor4.id,
      appointmentDate: tomorrow,
      status: "CANCELLED",
      notes: "Cancelled by patient"
    }
  });

  console.log(`Created 5 appointments: ID [${appt1.id}, ${appt2.id}, ${appt3.id}, ${appt4.id}, ${appt5.id}]`);
  console.log("Database seeding completed successfully.");
}

seed()
  .catch((e) => {
    console.error("Error during database seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
