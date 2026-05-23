import express from 'express';
import dbHelper from '../config/dbHelper.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// 1. Submit a new Inquiry (Public endpoint used by Contact Page)
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }
    
    const newInquiry = await dbHelper.create('Inquiry', {
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString()
    });
    
    res.status(201).json({ success: true, message: 'Inquiry received successfully.', inquiry: newInquiry });
  } catch (error) {
    console.error('Error submitting inquiry:', error.message);
    res.status(500).json({ success: false, message: 'Failed to submit inquiry.' });
  }
});

// 2. Fetch all inquiries (Protected: Available to logged-in users)
router.get('/', verifyToken, async (req, res) => {
  try {
    const inquiries = await dbHelper.find('Inquiry');
    // Sort by createdAt descending
    const sorted = [...inquiries].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.status(200).json({ success: true, inquiries: sorted });
  } catch (error) {
    console.error('Error fetching inquiries:', error.message);
    res.status(500).json({ success: false, message: 'Failed to retrieve inquiries.' });
  }
});

export default router;
