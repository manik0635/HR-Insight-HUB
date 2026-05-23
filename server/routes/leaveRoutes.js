import express from 'express';
import { 
  getLeaves, 
  createLeave, 
  updateLeaveStatus, 
  getLeaveEntitlements 
} from '../controllers/leaveController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

router.get('/', getLeaves);
router.post('/', createLeave);
router.put('/:id', updateLeaveStatus);
router.get('/entitlements/:employeeId', getLeaveEntitlements);

export default router;
