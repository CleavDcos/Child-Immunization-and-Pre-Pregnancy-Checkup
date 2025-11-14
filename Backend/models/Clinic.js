const db = require('../config/db');

class Clinic {
    // Create a new clinic
    static async create(clinicData) {
        const { name, address, contact } = clinicData;
        const [result] = await db.execute(
            'INSERT INTO clinics (name, address, contact) VALUES (?, ?, ?)',
            [name, address, contact]
        );
        return result.insertId;
    }

    // Get all clinics
    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM clinics ORDER BY name');
        return rows;
    }

    // Find clinic by ID
    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM clinics WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    // Update clinic
    static async update(id, clinicData) {
        const { name, address, contact } = clinicData;
        const [result] = await db.execute(
            'UPDATE clinics SET name = ?, address = ?, contact = ? WHERE id = ?',
            [name, address, contact, id]
        );
        return result.affectedRows > 0;
    }

    // Delete clinic
    static async delete(id) {
        const [result] = await db.execute('DELETE FROM clinics WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Clinic;

