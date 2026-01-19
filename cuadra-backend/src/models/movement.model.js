import pool from '../config/db.js';

export const countMonthlyMovements = async (userId, year, month) => {
    const [rows] = await pool.query(
        `
    SELECT COUNT(*) as total
    FROM movements
    WHERE user_id = ?
      AND YEAR(created_at) = ?
      AND MONTH(created_at) = ?
    `,
        [userId, year, month]
    );

    return rows[0].total;
};

export const createMovement = async (movement) => {
    const {
        id,
        user_id,
        type,
        amount,
        description,
        category,
        source,
        date
    } = movement;

    await pool.query(
        `
    INSERT INTO movements
    (id, user_id, type, amount, description, category, source, date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
        [id, user_id, type, amount, description, category, source, date]
    );
};

export const getUserMovements = async (userId) => {
    const [rows] = await pool.query(
        `
    SELECT *
    FROM movements
    WHERE user_id = ?
    ORDER BY date DESC
    `,
        [userId]
    );

    return rows;
};
