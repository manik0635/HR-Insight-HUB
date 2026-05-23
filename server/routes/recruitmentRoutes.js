import express from 'express';
import { getApplications, parseResume, updateApplicationStatus } from '../controllers/recruitmentController.js';
import { verifyToken, restrictTo } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.get('/', getApplications);
router.post('/parse', parseResume);
router.put('/:id', restrictTo('HR', 'Admin'), updateApplicationStatus);

export default router;
