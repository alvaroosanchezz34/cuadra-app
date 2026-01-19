import { Router } from 'express';
import { create, list } from '../controllers/movements.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { planMiddleware } from '../middlewares/plan.middleware.js';

const router = Router();

router.post('/', authMiddleware, planMiddleware, create);
router.get('/', authMiddleware, list);

export default router;
