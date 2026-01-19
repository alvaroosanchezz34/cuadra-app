import express from 'express';
import cors from 'cors';
import pool from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import movementsRoutes from './routes/movements.routes.js';
import planRoutes from './routes/plan.routes.js';

const app = express();

app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/movements', movementsRoutes);
app.use('/api/plan', planRoutes);

app.get('/health', (req, res) => {
    res.json({ status: 'ok', app: 'Cuadra API' });
});


app.get('/db-test', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT 1 + 1 AS result');
        res.json({ db: 'ok', result: rows[0].result });
    } catch (error) {
        res.status(500).json({ db: 'error', error: error.message });
    }
});

export default app;
