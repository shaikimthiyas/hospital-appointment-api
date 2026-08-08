import { prisma } from "./lib/prisma";

async function main() {
  await prisma.appointment.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.patient.deleteMany();

  const doctor1 = await prisma.doctor.create({
    data: {
      name: "Dr. Sarah Smith",
      specialty: "Cardiology",
      email: "sarah.smith@hospital.com",
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: "Dr. John Brown",
      specialty: "Neurology",
      email: "john.brown@hospital.com",
    },
  });

  const patient1 = await prisma.patient.create({
    data: {
      name: "Alice Johnson",
      email: "alice@example.com",
      phone: "555-1001",
      dateOfBirth: new Date("1990-05-15"),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: "Bob Williams",
      email: "bob@example.com",
      phone: "555-1002",
      dateOfBirth: new Date("1985-10-20"),
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date("2027-01-15T10:00:00"),
      status: "scheduled",
      notes: "Regular checkup",
      patient: {
        connect: {
          id: patient1.id,
        },
      },
      doctor: {
        connect: {
          id: doctor1.id,
        },
      },
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date("2027-01-20T14:00:00"),
      status: "scheduled",
      notes: "Follow-up appointment",
      patient: {
        connect: {
          id: patient2.id,
        },
      },
      doctor: {
        connect: {
          id: doctor2.id,
        },
      },
    },
  });

  console.log("Seed completed successfully.");
  console.log("Doctors:", doctor1, doctor2);
  console.log("Patients:", patient1, patient2);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
  