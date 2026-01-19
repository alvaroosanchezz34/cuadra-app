import { updateUserPlan } from '../models/user.model.js';

const VALID_PLANS = ['free', 'medium', 'premium'];

export const changePlan = async (req, res) => {
    const { plan } = req.body;

    if (!VALID_PLANS.includes(plan)) {
        return res.status(400).json({ message: 'Plan no válido' });
    }

    await updateUserPlan(req.user.id, plan);

    res.json({
        message: `Plan actualizado a ${plan}`,
        plan
    });
};
