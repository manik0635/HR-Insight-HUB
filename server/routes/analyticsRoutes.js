import express from 'express';
import { getDashboardStats } from '../controllers/analyticsController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.get('/dashboard', getDashboardStats);

export default router;
