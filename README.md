# Hospital Appointment API

A complete, strongly-typed Node.js, TypeScript, and Prisma CRUD module for managing patients, doctors, and appointments in a PostgreSQL hospital domain.

## Stack
- **Runtime:** Node.js (v18+)
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma

## Setup

1. Install project dependencies:
```bash
npm install
```

2. Initialize or configure your PostgreSQL database:
```bash
# Ensure PostgreSQL is running on port 5432 and database hospital_api exists
```

## Environment

Create a `.env` file in the root directory (make sure it is not committed):

```env
DATABASE_URL="postgresql://<user>:<password>@localhost:5432/hospital_api?schema=public"
```

> **Note:** Replace `<user>` and `<password>` with your local PostgreSQL credentials.

## Prisma Commands

Introspect database schema:
```bash
npx prisma db pull
```

Generate Prisma Client:
```bash
npx prisma generate
```

Validate Prisma Schema:
```bash
npx prisma validate
```

Seed initial doctors, patients, and appointments:
```bash
npx prisma db seed
```

## Type Checking & Tests

Run TypeScript compiler check (no emit):
```bash
npx tsc --noEmit
```

Execute the full CRUD test suite:
```bash
npx ts-node src/test.ts
```

## CRUD Functions

### Patient CRUD (`src/patients.ts`)
- `createPatient(data)`: Creates a new patient record using `prisma.patient.create()`.
- `getPatient(id)`: Retrieves a single patient by primary key ID using `prisma.patient.findUnique()`.
- `searchPatients(query)`: Case-insensitive search across patient names, emails, and phone numbers.
- `updatePatientPhone(id, phoneNumber)`: Updates only the patient's phone number.
- `deletePatient(id)`: Deletes a patient by primary key, respecting foreign key relation constraints.

### Doctor CRUD (`src/doctors.ts`)
- `createDoctor(data)`: Creates a new doctor record with medical specialty.
- `getDoctor(id)`: Finds a doctor by ID using `prisma.doctor.findUnique()`.
- `listDoctorsBySpecialty(specialty)`: Filters doctors by medical specialty with deterministic sorting.
- `deleteDoctor(id)`: Deletes a doctor record by primary key ID, respecting appointment foreign key rules.

### Appointment CRUD (`src/appointments.ts`)
- `bookAppointment(input)`: Books an appointment using Prisma `connect` for patient and doctor, and `include` for eager relation loading.
- `getAppointmentFull(id)`: Retrieves an appointment with full patient and doctor details using `include`.
- `getDoctorUpcomingAppointments(doctorId)`: Retrieves upcoming (date >= now) non-cancelled appointments for a doctor, sorted ascending.
- `setAppointmentStatus(id, status)`: Updates appointment status using strongly-typed values.
- `cancelAllPatientAppointments(patientId)`: Bulk-cancels all active appointments for a patient using `prisma.appointment.updateMany()`.
- `deleteAppointment(id)`: Deletes an appointment by primary key using `prisma.appointment.delete()`.
