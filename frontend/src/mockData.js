// Mock data for frontend-only implementation

export const mockUsers = {
  patient: {
    id: 'patient-1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    role: 'patient',
    phone: '+1-234-567-8900',
    dateOfBirth: '1995-03-15'
  },
  doctor: {
    id: 'doctor-1',
    name: 'Dr. Michael Chen',
    email: 'dr.chen@example.com',
    role: 'doctor',
    specialization: 'Pediatrics & Immunology',
    license: 'MD-12345'
  }
};

export const mockAppointments = [
  {
    id: 'apt-1',
    patient_name: 'Sarah Johnson',
    patient_id: 'patient-1',
    clinic_name: 'Central Health Clinic',
    clinic_id: 'clinic-1',
    doctor_name: 'Dr. Michael Chen',
    doctor_id: 'doctor-1',
    appointment_date: '2025-07-25T10:00:00',
    appointment_type: 'immunization',
    status: 'pending',
    notes: '6-month vaccination checkup'
  },
  {
    id: 'apt-2',
    patient_name: 'Emma Williams',
    patient_id: 'patient-2',
    clinic_name: 'Family Care Center',
    clinic_id: 'clinic-2',
    doctor_name: 'Dr. Michael Chen',
    doctor_id: 'doctor-1',
    appointment_date: '2025-07-26T14:30:00',
    appointment_type: 'pre-pregnancy',
    status: 'approved',
    notes: 'Pre-pregnancy health screening'
  },
  {
    id: 'apt-3',
    patient_name: 'Sarah Johnson',
    patient_id: 'patient-1',
    clinic_name: 'Central Health Clinic',
    clinic_id: 'clinic-1',
    doctor_name: 'Dr. Emily Rodriguez',
    doctor_id: 'doctor-2',
    appointment_date: '2025-07-20T09:00:00',
    appointment_type: 'immunization',
    status: 'completed',
    notes: 'MMR vaccine administered'
  }
];

export const mockClinics = [
  {
    id: 'clinic-1',
    name: 'Central Health Clinic',
    address: '123 Main Street, Medical District',
    contact: '+1-555-0100',
    hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-2PM',
    created_at: '2024-01-15'
  },
  {
    id: 'clinic-2',
    name: 'Family Care Center',
    address: '456 Oak Avenue, Riverside',
    contact: '+1-555-0200',
    hours: 'Mon-Sat: 9AM-5PM',
    created_at: '2024-02-20'
  },
  {
    id: 'clinic-3',
    name: 'Pediatric Wellness Hub',
    address: '789 Elm Boulevard, Downtown',
    contact: '+1-555-0300',
    hours: 'Mon-Fri: 7AM-7PM',
    created_at: '2024-03-10'
  }
];

export const mockVaccines = [
  {
    id: 'vac-1',
    name: 'MMR (Measles, Mumps, Rubella)',
    description: 'Combined vaccine for measles, mumps, and rubella',
    recommended_age: '12-15 months',
    doses_required: 2,
    manufacturer: 'Merck & Co.',
    available: true
  },
  {
    id: 'vac-2',
    name: 'DTaP (Diphtheria, Tetanus, Pertussis)',
    description: 'Protects against diphtheria, tetanus, and whooping cough',
    recommended_age: '2 months',
    doses_required: 5,
    manufacturer: 'GSK',
    available: true
  },
  {
    id: 'vac-3',
    name: 'Hepatitis B',
    description: 'Prevents hepatitis B infection',
    recommended_age: 'Birth',
    doses_required: 3,
    manufacturer: 'Merck & Co.',
    available: true
  },
  {
    id: 'vac-4',
    name: 'Polio (IPV)',
    description: 'Inactivated polio vaccine',
    recommended_age: '2 months',
    doses_required: 4,
    manufacturer: 'Sanofi Pasteur',
    available: false
  }
];

export const mockImmunizationRecords = [
  {
    id: 'imm-1',
    patient_name: 'Sarah Johnson',
    patient_id: 'patient-1',
    vaccine_name: 'MMR',
    vaccine_id: 'vac-1',
    administered_date: '2025-06-15',
    administered_by: 'Dr. Emily Rodriguez',
    clinic_name: 'Central Health Clinic',
    dose_number: 1,
    next_dose_date: '2029-06-15',
    notes: 'No adverse reactions reported'
  },
  {
    id: 'imm-2',
    patient_name: 'Emma Williams',
    patient_id: 'patient-2',
    vaccine_name: 'Hepatitis B',
    vaccine_id: 'vac-3',
    administered_date: '2025-05-10',
    administered_by: 'Dr. Michael Chen',
    clinic_name: 'Family Care Center',
    dose_number: 2,
    next_dose_date: '2025-11-10',
    notes: 'Patient tolerated well'
  },
  {
    id: 'imm-3',
    patient_name: 'Sarah Johnson',
    patient_id: 'patient-1',
    vaccine_name: 'DTaP',
    vaccine_id: 'vac-2',
    administered_date: '2025-04-20',
    administered_by: 'Dr. Michael Chen',
    clinic_name: 'Central Health Clinic',
    dose_number: 1,
    next_dose_date: '2025-08-20',
    notes: 'First dose administered successfully'
  }
];

// Helper function to simulate API delay
export const simulateApiDelay = (ms = 500) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Mock localStorage for auth
export const mockAuth = {
  login: (email, role) => {
    const token = `mock-jwt-token-${role}-${Date.now()}`;
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    localStorage.setItem('user', JSON.stringify(mockUsers[role]));
    return { token, user: mockUsers[role] };
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
  },
  getToken: () => localStorage.getItem('token'),
  getRole: () => localStorage.getItem('role'),
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  isAuthenticated: () => !!localStorage.getItem('token')
};
