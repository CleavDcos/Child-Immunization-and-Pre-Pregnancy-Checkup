-- Child Immunization & Pre-Pregnancy Checkup Management System
-- Database: immunization_system

CREATE DATABASE IF NOT EXISTS immunization_system;
USE immunization_system;

-- Table: users
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('patient', 'doctor') NOT NULL,
    phone VARCHAR(20),
    clinic_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (clinic_id) REFERENCES clinics(id) ON DELETE SET NULL
);

-- Table: clinics
CREATE TABLE IF NOT EXISTS clinics (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    contact VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: vaccines
CREATE TABLE IF NOT EXISTS vaccines (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    age_group VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: appointments
CREATE TABLE IF NOT EXISTS appointments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    doctor_id INT NULL,
    clinic_id INT NOT NULL,
    appointment_date DATETIME NOT NULL,
    appointment_type ENUM('immunization', 'pre_pregnancy') NOT NULL,
    status ENUM('pending', 'approved', 'rejected', 'completed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (clinic_id) REFERENCES clinics(id) ON DELETE CASCADE
);

-- Table: immunization_records
CREATE TABLE IF NOT EXISTS immunization_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    clinic_id INT NOT NULL,
    vaccine_id INT NOT NULL,
    date_given DATETIME NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (clinic_id) REFERENCES clinics(id) ON DELETE CASCADE,
    FOREIGN KEY (vaccine_id) REFERENCES vaccines(id) ON DELETE CASCADE
);

-- Insert sample data (optional)
-- Sample clinic
INSERT INTO clinics (name, address, contact) VALUES 
('City Health Clinic', '123 Main Street, City', '123-456-7890');

-- Sample vaccines
INSERT INTO vaccines (name, description, age_group) VALUES 
('BCG', 'Bacillus Calmette-Guérin vaccine for tuberculosis', 'At birth'),
('DPT', 'Diphtheria, Pertussis, and Tetanus vaccine', '6 weeks - 18 months'),
('MMR', 'Measles, Mumps, and Rubella vaccine', '12-15 months'),
('Hepatitis B', 'Hepatitis B vaccine', 'At birth - 18 months'),
('Polio', 'Polio vaccine', '6 weeks - 18 months');

