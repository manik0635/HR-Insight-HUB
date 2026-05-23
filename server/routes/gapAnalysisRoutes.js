import express from 'express';
import { analyzeGap } from '../controllers/gapAnalysisController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.post('/analyze', analyzeGap);

export default router;
