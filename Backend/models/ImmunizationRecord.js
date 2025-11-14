const db = require('../config/db');

class ImmunizationRecord {
    // Create a new immunization record
    static async create(recordData) {
        const { patient_id, doctor_id, clinic_id, vaccine_id, date_given, notes } = recordData;
        const [result] = await db.execute(
            'INSERT INTO immunization_records (patient_id, doctor_id, clinic_id, vaccine_id, date_given, notes) VALUES (?, ?, ?, ?, ?, ?)',
            [patient_id, doctor_id, clinic_id, vaccine_id, date_given, notes]
        );
        return result.insertId;
    }

    // Get all immunization records
    static async findAll() {
        const [rows] = await db.execute(
            `SELECT ir.*, 
                    p.name as patient_name, p.email as patient_email,
                    d.name as doctor_name,
                    c.name as clinic_name,
                    v.name as vaccine_name, v.description as vaccine_description, v.age_group
             FROM immunization_records ir
             LEFT JOIN users p ON ir.patient_id = p.id
             LEFT JOIN users d ON ir.doctor_id = d.id
             LEFT JOIN clinics c ON ir.clinic_id = c.id
             LEFT JOIN vaccines v ON ir.vaccine_id = v.id
             ORDER BY ir.date_given DESC`
        );
        return rows;
    }

    // Find record by ID
    static async findById(id) {
        const [rows] = await db.execute(
            `SELECT ir.*, 
                    p.name as patient_name, p.email as patient_email,
                    d.name as doctor_name,
                    c.name as clinic_name,
                    v.name as vaccine_name, v.description as vaccine_description, v.age_group
             FROM immunization_records ir
             LEFT JOIN users p ON ir.patient_id = p.id
             LEFT JOIN users d ON ir.doctor_id = d.id
             LEFT JOIN clinics c ON ir.clinic_id = c.id
             LEFT JOIN vaccines v ON ir.vaccine_id = v.id
             WHERE ir.id = ?`,
            [id]
        );
        return rows[0];
    }

    // Get records by patient ID
    static async findByPatientId(patient_id) {
        const [rows] = await db.execute(
            `SELECT ir.*, 
                    d.name as doctor_name,
                    c.name as clinic_name,
                    v.name as vaccine_name, v.description as vaccine_description, v.age_group
             FROM immunization_records ir
             LEFT JOIN users d ON ir.doctor_id = d.id
             LEFT JOIN clinics c ON ir.clinic_id = c.id
             LEFT JOIN vaccines v ON ir.vaccine_id = v.id
             WHERE ir.patient_id = ?
             ORDER BY ir.date_given DESC`,
            [patient_id]
        );
        return rows;
    }

    // Get records by doctor ID
    static async findByDoctorId(doctor_id) {
        const [rows] = await db.execute(
            `SELECT ir.*, 
                    p.name as patient_name, p.email as patient_email,
                    c.name as clinic_name,
                    v.name as vaccine_name, v.description as vaccine_description, v.age_group
             FROM immunization_records ir
             LEFT JOIN users p ON ir.patient_id = p.id
             LEFT JOIN clinics c ON ir.clinic_id = c.id
             LEFT JOIN vaccines v ON ir.vaccine_id = v.id
             WHERE ir.doctor_id = ?
             ORDER BY ir.date_given DESC`,
            [doctor_id]
        );
        return rows;
    }

    // Update record
    static async update(id, recordData) {
        const { vaccine_id, date_given, notes } = recordData;
        const [result] = await db.execute(
            'UPDATE immunization_records SET vaccine_id = ?, date_given = ?, notes = ? WHERE id = ?',
            [vaccine_id, date_given, notes, id]
        );
        return result.affectedRows > 0;
    }

    // Delete record
    static async delete(id) {
        const [result] = await db.execute('DELETE FROM immunization_records WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = ImmunizationRecord;

