const db = require('../config/db');

class Vaccine {
    // Create a new vaccine
    static async create(vaccineData) {
        const { name, description, age_group } = vaccineData;
        const [result] = await db.execute(
            'INSERT INTO vaccines (name, description, age_group) VALUES (?, ?, ?)',
            [name, description, age_group]
        );
        return result.insertId;
    }

    // Get all vaccines
    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM vaccines ORDER BY name');
        return rows;
    }

    // Find vaccine by ID
    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM vaccines WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    // Update vaccine
    static async update(id, vaccineData) {
        const { name, description, age_group } = vaccineData;
        const [result] = await db.execute(
            'UPDATE vaccines SET name = ?, description = ?, age_group = ? WHERE id = ?',
            [name, description, age_group, id]
        );
        return result.affectedRows > 0;
    }

    // Delete vaccine
    static async delete(id) {
        const [result] = await db.execute('DELETE FROM vaccines WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Vaccine;

