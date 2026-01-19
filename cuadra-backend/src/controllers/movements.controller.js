import { v4 as uuid } from 'uuid';
import {
    createMovement,
    getUserMovements
} from '../models/movement.model.js';

export const create = async (req, res) => {
    const { type, amount, description, category, date } = req.body;

    if (!type || !amount || !date) {
        return res.status(400).json({ message: 'Datos obligatorios faltantes' });
    }

    const movement = {
        id: uuid(),
        user_id: req.user.id,
        type,
        amount,
        description: description || null,
        category: category || null,
        source: 'manual',
        date
    };

    await createMovement(movement);

    res.status(201).json({ message: 'Movimiento creado' });
};

export const list = async (req, res) => {
    const movements = await getUserMovements(req.user.id);
    res.json(movements);
};
