import express from 'express';
import { getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee } from '../controllers/employeeController.js';
import { verifyToken, restrictTo } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken); // All routes require authentication

router.get('/', getEmployees);
router.get('/:id', getEmployeeById);
router.post('/', restrictTo('HR', 'Admin'), createEmployee);
router.put('/:id', updateEmployee);
router.delete('/:id', restrictTo('HR', 'Admin'), deleteEmployee);

export default router;
