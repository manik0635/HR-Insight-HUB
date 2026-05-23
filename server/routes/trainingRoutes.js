import express from 'express';
import { getTrainings, assignTraining, updateProgress } from '../controllers/trainingController.js';
import { verifyToken, restrictTo } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.get('/', getTrainings);
router.post('/assign', restrictTo('HR', 'Admin'), assignTraining);
router.post('/progress', updateProgress);

export default router;
