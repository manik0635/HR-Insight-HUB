import express from 'express';
import { chatAssistant } from '../controllers/chatbotController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.use(verifyToken);

router.post('/', chatAssistant);

export default router;
