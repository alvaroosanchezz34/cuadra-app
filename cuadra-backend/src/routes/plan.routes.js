import { Router } from 'express';
import { changePlan } from '../controllers/plan.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/change', authMiddleware, changePlan);

export default router;
