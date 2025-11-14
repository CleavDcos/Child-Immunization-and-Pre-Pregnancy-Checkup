const db = require('../config/db');

class User {
    // Create a new user
    static async create(userData) {
        const { name, email, password, role, phone, clinic_id } = userData;
        const [result] = await db.execute(
            'INSERT INTO users (name, email, password, role, phone, clinic_id) VALUES (?, ?, ?, ?, ?, ?)',
            [name, email, password, role, phone, clinic_id || null]
        );
        return result.insertId;
    }

    // Find user by email
    static async findByEmail(email) {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0];
    }

    // Find user by ID
    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT id, name, email, role, phone, clinic_id, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    // Get all users by role
    static async findByRole(role) {
        const [rows] = await db.execute(
            'SELECT id, name, email, role, phone, clinic_id, created_at FROM users WHERE role = ?',
            [role]
        );
        return rows;
    }

    // Get all doctors
    static async getAllDoctors() {
        const [rows] = await db.execute(
            `SELECT u.id, u.name, u.email, u.phone, u.clinic_id, c.name as clinic_name 
             FROM users u 
             LEFT JOIN clinics c ON u.clinic_id = c.id 
             WHERE u.role = 'doctor'`
        );
        return rows;
    }

    // Update user
    static async update(id, userData) {
        const { name, phone, clinic_id } = userData;
        const [result] = await db.execute(
            'UPDATE users SET name = ?, phone = ?, clinic_id = ? WHERE id = ?',
            [name, phone, clinic_id, id]
        );
        return result.affectedRows > 0;
    }

    // Delete user
    static async delete(id) {
        const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = User;

