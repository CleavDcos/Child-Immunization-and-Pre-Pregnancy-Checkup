const db = require('../config/db');

class Appointment {
    // Create a new appointment
    static async create(appointmentData) {
        const { patient_id, doctor_id, clinic_id, appointment_date, appointment_type } = appointmentData;
        const [result] = await db.execute(
            'INSERT INTO appointments (patient_id, doctor_id, clinic_id, appointment_date, appointment_type) VALUES (?, ?, ?, ?, ?)',
            [patient_id, doctor_id, clinic_id, appointment_date, appointment_type]
        );
        return result.insertId;
    }

    // Get all appointments
    static async findAll() {
        const [rows] = await db.execute(
            `SELECT a.*, 
                    p.name as patient_name, p.email as patient_email,
                    d.name as doctor_name, d.email as doctor_email,
                    c.name as clinic_name
             FROM appointments a
             LEFT JOIN users p ON a.patient_id = p.id
             LEFT JOIN users d ON a.doctor_id = d.id
             LEFT JOIN clinics c ON a.clinic_id = c.id
             ORDER BY a.appointment_date DESC`
        );
        return rows;
    }

    // Find appointment by ID
    static async findById(id) {
        const [rows] = await db.execute(
            `SELECT a.*, 
                    p.name as patient_name, p.email as patient_email,
                    d.name as doctor_name, d.email as doctor_email,
                    c.name as clinic_name
             FROM appointments a
             LEFT JOIN users p ON a.patient_id = p.id
             LEFT JOIN users d ON a.doctor_id = d.id
             LEFT JOIN clinics c ON a.clinic_id = c.id
             WHERE a.id = ?`,
            [id]
        );
        return rows[0];
    }

    // Get appointments by patient ID
    static async findByPatientId(patient_id) {
        const [rows] = await db.execute(
            `SELECT a.*, 
                    d.name as doctor_name,
                    c.name as clinic_name
             FROM appointments a
             LEFT JOIN users d ON a.doctor_id = d.id
             LEFT JOIN clinics c ON a.clinic_id = c.id
             WHERE a.patient_id = ?
             ORDER BY a.appointment_date DESC`,
            [patient_id]
        );
        return rows;
    }

    // Get appointments by doctor ID
    static async findByDoctorId(doctor_id) {
        const [rows] = await db.execute(
            `SELECT a.*, 
                    p.name as patient_name, p.email as patient_email,
                    c.name as clinic_name
             FROM appointments a
             LEFT JOIN users p ON a.patient_id = p.id
             LEFT JOIN clinics c ON a.clinic_id = c.id
             WHERE a.doctor_id = ?
             ORDER BY a.appointment_date DESC`,
            [doctor_id]
        );
        return rows;
    }

    // Update appointment status
    static async updateStatus(id, status, doctor_id = null) {
        const [result] = await db.execute(
            'UPDATE appointments SET status = ?, doctor_id = COALESCE(?, doctor_id) WHERE id = ?',
            [status, doctor_id, id]
        );
        return result.affectedRows > 0;
    }

    // Update appointment
    static async update(id, appointmentData) {
        const { appointment_date, appointment_type, status } = appointmentData;
        const [result] = await db.execute(
            'UPDATE appointments SET appointment_date = ?, appointment_type = ?, status = ? WHERE id = ?',
            [appointment_date, appointment_type, status, id]
        );
        return result.affectedRows > 0;
    }

    // Delete appointment
    static async delete(id) {
        const [result] = await db.execute('DELETE FROM appointments WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Appointment;

