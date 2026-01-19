import { countMonthlyMovements } from '../models/movement.model.js';

const PLAN_LIMITS = {
    free: 100,
    medium: 2000,
    premium: Infinity
};

export const planMiddleware = async (req, res, next) => {
    try {
        const { id: userId, plan } = req.user;

        // 1. Bloquear source bank si no es premium
        if (req.body.source === 'bank' && plan !== 'premium') {
            return res.status(403).json({
                message: 'La conexión bancaria solo está disponible en el plan premium'
            });
        }

        // 2. Obtener mes y año actual
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1; // JS empieza en 0

        // 3. Contar movimientos del mes
        const total = await countMonthlyMovements(userId, year, month);
        const limit = PLAN_LIMITS[plan];

        // 4. Comparar con límite
        if (total >= limit) {
            return res.status(403).json({
                message: `Has alcanzado el límite mensual de movimientos (${limit})`
            });
        }

        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al validar el plan' });
    }
};
