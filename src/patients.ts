import { Patient, Prisma } from "@prisma/client";
import { prisma } from "./lib/prisma";

/**
 * Creates a new patient record.
 */
export async function createPatient(
  data: Prisma.PatientCreateInput
): Promise<Patient> {
  return await prisma.patient.create({
    data
  });
}

/**
 * Finds a single patient by primary key ID.
 */
export async function getPatient(id: number): Promise<Patient | null> {
  return await prisma.patient.findUnique({
    where: { id }
  });
}

/**
 * Searches for patients matching a query against name, email, or phone number.
 * Performs case-insensitive matching where supported by PostgreSQL.
 */
export async function searchPatients(query: string): Promise<Patient[]> {
  return await prisma.patient.findMany({
    where: {
      OR: [
        { firstName: { contains: query, mode: "insensitive" } },
        { lastName: { contains: query, mode: "insensitive" } },
        { email: { contains: query, mode: "insensitive" } },
        { phoneNumber: { contains: query, mode: "insensitive" } }
      ]
    },
    orderBy: { id: "asc" }
  });
}

/**
 * Updates only the phone number of a patient.
 */
export async function updatePatientPhone(
  id: number,
  phoneNumber: string
): Promise<Patient> {
  return await prisma.patient.update({
    where: { id },
    data: { phoneNumber }
  });
}

/**
 * Deletes a patient by primary key.
 * Respects and preserves foreign key relation constraints.
 */
export async function deletePatient(id: number): Promise<Patient> {
  return await prisma.patient.delete({
    where: { id }
  });
}
