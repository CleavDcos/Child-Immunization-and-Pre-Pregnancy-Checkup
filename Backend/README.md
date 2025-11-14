# Child Immunization & Pre-Pregnancy Checkup Management System

A complete backend system built with Node.js, Express.js, and MySQL for managing child immunization and pre-pregnancy checkup appointments.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database (using mysql2)
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **MVC Pattern** - Architecture

## Features

- User authentication (Register/Login) with JWT
- Role-based access control (Patient, Doctor)
- Appointment booking and management
- Vaccine CRUD operations
- Clinic management
- Immunization record tracking
- Pre-pregnancy checkup appointments

## Project Structure

```
DBMS/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── appointmentController.js
│   ├── vaccineController.js
│   ├── clinicController.js
│   └── immunizationController.js
├── models/
│   ├── User.js
│   ├── Clinic.js
│   ├── Vaccine.js
│   ├── Appointment.js
│   └── ImmunizationRecord.js
├── routes/
│   ├── authRoutes.js
│   ├── appointmentRoutes.js
│   ├── vaccineRoutes.js
│   ├── clinicRoutes.js
│   └── immunizationRoutes.js
├── middleware/
│   ├── auth.js               # JWT authentication
│   └── roleCheck.js          # Role-based access control
├── app.js                    # Main application file
├── create_tables.sql         # Database schema
├── package.json
└── .env.example
```

## Installation

1. **Clone the repository** (or navigate to project directory)

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Update the values in `.env`:
     ```
     PORT=3000
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_password
     DB_NAME=immunization_system
     JWT_SECRET=your_super_secret_jwt_key
     JWT_EXPIRE=7d
     ```

4. **Set up MySQL database:**
   - Open MySQL Workbench or command line
   - Run the `create_tables.sql` script to create the database and tables

5. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (Protected)

### Appointments
- `POST /api/appointments` - Create appointment (Patient only)
- `GET /api/appointments` - Get all appointments (filtered by role)
- `GET /api/appointments/:id` - Get appointment by ID
- `PUT /api/appointments/:id` - Update appointment
- `PUT /api/appointments/:id/status` - Update appointment status (Doctor only)
- `DELETE /api/appointments/:id` - Delete appointment

### Vaccines
- `GET /api/vaccines` - Get all vaccines
- `GET /api/vaccines/:id` - Get vaccine by ID
- `POST /api/vaccines` - Create vaccine (Doctor only)
- `PUT /api/vaccines/:id` - Update vaccine (Doctor only)
- `DELETE /api/vaccines/:id` - Delete vaccine (Doctor only)

### Clinics
- `GET /api/clinics` - Get all clinics
- `GET /api/clinics/:id` - Get clinic by ID
- `POST /api/clinics` - Create clinic (Doctor only)
- `PUT /api/clinics/:id` - Update clinic (Doctor only)
- `DELETE /api/clinics/:id` - Delete clinic (Doctor only)

### Immunization Records
- `GET /api/immunization` - Get all records (filtered by role)
- `GET /api/immunization/:id` - Get record by ID
- `GET /api/immunization/patient/:patient_id` - Get records by patient
- `POST /api/immunization` - Create record (Doctor only)
- `PUT /api/immunization/:id` - Update record (Doctor only)
- `DELETE /api/immunization/:id` - Delete record (Doctor only)

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## User Roles

- **Patient**: Can book appointments, view their own records
- **Doctor**: Can manage appointments, create records, manage vaccines and clinics

## Database Schema

The system uses the following main tables:
- `users` - User accounts (patients and doctors)
- `clinics` - Clinic information
- `vaccines` - Vaccine catalog
- `appointments` - Appointment bookings
- `immunization_records` - Immunization history

## Sample Requests

### Register Patient
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "patient",
  "phone": "123-456-7890"
}
```

### Register Doctor
```json
POST /api/auth/register
{
  "name": "Dr. Jane Smith",
  "email": "jane@example.com",
  "password": "password123",
  "role": "doctor",
  "phone": "123-456-7890",
  "clinic_id": 1
}
```

### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Appointment (Patient)
```json
POST /api/appointments
Authorization: Bearer <token>
{
  "clinic_id": 1,
  "appointment_date": "2024-12-25 10:00:00",
  "appointment_type": "immunization",
  "doctor_id": 2
}
```

## License

ISC

