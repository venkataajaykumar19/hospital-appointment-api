import { Appointment, Prisma } from "@prisma/client";
import { prisma } from "./lib/prisma";

export type AppointmentWithPatientAndDoctor = Prisma.AppointmentGetPayload<{
  include: {
    patient: true;
    doctor: true;
  };
}>;

export type AppointmentWithPatient = Prisma.AppointmentGetPayload<{
  include: {
    patient: true;
  };
}>;

export interface BookAppointmentInput {
  patientId: number;
  doctorId: number;
  appointmentDate: Date;
  status?: string;
  notes?: string | null;
}

/**
 * Books an appointment using Prisma connect for relationships and include for eager loading.
 */
export async function bookAppointment(
  input: BookAppointmentInput
): Promise<AppointmentWithPatientAndDoctor> {
  return await prisma.appointment.create({
    data: {
      appointmentDate: input.appointmentDate,
      status: input.status ?? "SCHEDULED",
      notes: input.notes,
      patient: {
        connect: { id: input.patientId }
      },
      doctor: {
        connect: { id: input.doctorId }
      }
    },
    include: {
      patient: true,
      doctor: true
    }
  });
}

/**
 * Retrieves the full appointment record including its associated patient and doctor.
 */
export async function getAppointmentFull(
  id: number
): Promise<AppointmentWithPatientAndDoctor | null> {
  return await prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true
    }
  });
}

/**
 * Retrieves upcoming non-cancelled appointments for a specific doctor, ordered ascending by date.
 */
export async function getDoctorUpcomingAppointments(
  doctorId: number
): Promise<AppointmentWithPatient[]> {
  return await prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: {
        gte: new Date()
      },
      status: {
        not: "CANCELLED"
      }
    },
    include: {
      patient: true
    },
    orderBy: {
      appointmentDate: "asc"
    }
  });
}

/**
 * Updates the status of a single appointment.
 */
export async function setAppointmentStatus(
  id: number,
  status: string
): Promise<Appointment> {
  return await prisma.appointment.update({
    where: { id },
    data: { status }
  });
}

/**
 * Cancels all non-cancelled appointments for a specific patient.
 */
export async function cancelAllPatientAppointments(
  patientId: number
): Promise<Prisma.BatchPayload> {
  return await prisma.appointment.updateMany({
    where: {
      patientId,
      status: {
        not: "CANCELLED"
      }
    },
    data: {
      status: "CANCELLED"
    }
  });
}

/**
 * Deletes a single appointment by its primary key ID.
 */
export async function deleteAppointment(id: number): Promise<Appointment> {
  return await prisma.appointment.delete({
    where: { id }
  });
}
