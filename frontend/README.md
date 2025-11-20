# Child Immunization & Pre-Pregnancy Checkup Management System

A comprehensive healthcare management system built with React + Vite, Tailwind CSS, and modern UI/UX design.

## Features

### For Patients
- **Dashboard**: View upcoming appointments and health statistics
- **Book Appointments**: Schedule immunization or pre-pregnancy checkups
- **My Appointments**: Manage and track appointment status
- **Health Records**: Access complete immunization history

### For Doctors
- **Dashboard**: Overview of pending approvals and today's schedule
- **Manage Appointments**: Review, approve, and complete patient bookings
- **Immunization Records**: View and manage all patient vaccination records
- **Manage Clinics**: Add, edit, and remove clinic information
- **Manage Vaccines**: Update vaccine inventory and availability

## Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **HTTP Client**: Axios

## Design Theme

**Medical Dark Theme**
- Background: `#0f172a` (slate-900)
- Primary Accent: `#22d3ee` (cyan-400)
- Secondary Accent: `#10b981` (emerald-400)
- Typography: Inter font family

## Installation

### Prerequisites
- Node.js 18+ and npm/yarn
- Backend API running on port 8001 (or configured in .env)

### Setup

1. **Install dependencies:**
   ```bash
   cd /app/frontend
   yarn install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the frontend directory:
   ```env
   VITE_BACKEND_URL=http://localhost:8001
   ```

3. **Start development server:**
   ```bash
   yarn start
   ```
   The app will run at `http://localhost:3000`

4. **Build for production:**
   ```bash
   yarn build
   ```

## Demo Credentials

### Patient Account
- Email: `patient@example.com` or `sarah@example.com`
- Password: any

### Doctor Account
- Email: `doctor@example.com` or `dr.chen@example.com`
- Password: any

## Project Structure

```
frontend/
├── public/
│   └── logo.svg              # Custom medical logo
├── src/
│   ├── api/
│   │   └── axios.js          # Axios configuration with interceptors
│   ├── components/
│   │   ├── ContainerScroll.jsx
│   │   ├── DashboardLayout.jsx
│   │   ├── HeroScrollDemo.jsx
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── patient/          # Patient-specific pages
│   │   ├── doctor/           # Doctor-specific pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── container-scroll-animation.css
│   ├── App.jsx               # Main app with routing
│   ├── main.jsx              # App entry point
│   └── mockData.js           # Mock data for frontend-only demo
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Backend Integration

The frontend is configured to connect to the backend API. All API calls use axios with:
- Base URL: `VITE_BACKEND_URL/api`
- JWT token authentication via Authorization header
- Automatic 401 redirect to login

### API Endpoints Expected

**Authentication**
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login
- GET `/api/auth/profile` - Get user profile

**Appointments**
- GET `/api/appointments` - List appointments
- POST `/api/appointments` - Create appointment
- PUT `/api/appointments/:id/status` - Update appointment status
- DELETE `/api/appointments/:id` - Cancel appointment

**Clinics**
- GET `/api/clinics` - List clinics
- POST `/api/clinics` - Create clinic
- PUT `/api/clinics/:id` - Update clinic
- DELETE `/api/clinics/:id` - Delete clinic

**Vaccines**
- GET `/api/vaccines` - List vaccines
- POST `/api/vaccines` - Create vaccine
- PUT `/api/vaccines/:id` - Update vaccine
- DELETE `/api/vaccines/:id` - Delete vaccine

**Immunization Records**
- GET `/api/immunization` - List records
- PUT `/api/immunization/:id` - Update record
- DELETE `/api/immunization/:id` - Delete record

## Current State

This is a **frontend-only implementation** with mock data. The UI is fully functional with:
- Mock authentication (localStorage)
- Mock API responses with simulated delays
- Full navigation and user flows
- Responsive design for mobile and desktop

To connect to a real backend, update the axios instance in `src/api/axios.js` and remove mock data logic.

## Notes

- All components use functional React with hooks
- Dark theme is default
- Uses Lucide React for icons (no emoji)
- Custom medical-themed logo (shield + baby + syringe)
- Framer Motion for smooth animations
- Tailwind CSS for styling
- Protected routes based on user role
