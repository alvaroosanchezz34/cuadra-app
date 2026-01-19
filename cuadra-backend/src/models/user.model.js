import pool from '../config/db.js';

export const findUserByEmail = async (email) => {
    const [rows] = await pool.query(
        'SELECT * FROM users WHERE email = ?',
        [email]
    );
    return rows[0];
};

export const createUser = async (user) => {
    const { id, email, password, plan } = user;

    await pool.query(
        'INSERT INTO users (id, email, password, plan) VALUES (?, ?, ?, ?)',
        [id, email, password, plan]
    );
};

export const updateUserPlan = async (userId, plan) => {
    await pool.query(
        'UPDATE users SET plan = ? WHERE id = ?',
        [plan, userId]
    );
};
