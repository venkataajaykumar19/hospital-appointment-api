import { Doctor, Prisma } from "@prisma/client";
import { prisma } from "./lib/prisma";

/**
 * Creates a new doctor record.
 */
export async function createDoctor(
  data: Prisma.DoctorCreateInput
): Promise<Doctor> {
  return await prisma.doctor.create({
    data
  });
}

/**
 * Finds a single doctor by primary key ID.
 */
export async function getDoctor(id: number): Promise<Doctor | null> {
  return await prisma.doctor.findUnique({
    where: { id }
  });
}

/**
 * Lists all doctors matching a given specialty, sorted deterministically by ID.
 */
export async function listDoctorsBySpecialty(
  specialty: string
): Promise<Doctor[]> {
  return await prisma.doctor.findMany({
    where: {
      specialty: {
        equals: specialty,
        mode: "insensitive"
      }
    },
    orderBy: { id: "asc" }
  });
}

/**
 * Deletes a doctor by primary key ID.
 * Respects foreign key relation constraints with appointments.
 */
export async function deleteDoctor(id: number): Promise<Doctor> {
  return await prisma.doctor.delete({
    where: { id }
  });
}
