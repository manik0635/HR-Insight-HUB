import express from 'express';
import { getRoles, createRole, getRoleMatches } from '../controllers/roleAnalysisController.js';
import { verifyToken, restrictTo } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.get('/', getRoles);
router.post('/', restrictTo('HR', 'Admin'), createRole);
router.get('/match/:id', getRoleMatches);

export default router;
