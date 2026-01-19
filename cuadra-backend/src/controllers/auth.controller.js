import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';
import { findUserByEmail, createUser } from '../models/user.model.js';

export const register = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email y password obligatorios' });
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
        return res.status(409).json({ message: 'Usuario ya existe' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
        id: uuid(),
        email,
        password: hashedPassword,
        plan: 'free'
    };

    await createUser(user);

    const token = jwt.sign(
        { id: user.id, plan: user.plan },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    res.status(201).json({ token });
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    if (!user) {
        return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
        return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
        { id: user.id, plan: user.plan },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    res.json({ token });
};

export const me = async (req, res) => {
    res.json({
        id: req.user.id,
        plan: req.user.plan
    });
};
