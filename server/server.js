import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';
import gapAnalysisRoutes from './routes/gapAnalysisRoutes.js';
import roleAnalysisRoutes from './routes/roleAnalysisRoutes.js';
import recruitmentRoutes from './routes/recruitmentRoutes.js';
import trainingRoutes from './routes/trainingRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import chatbotRoutes from './routes/chatbotRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import leaveRoutes from './routes/leaveRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Dynamic Database Connection
await connectDB();

// Global health route
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'HR Insight Hub Server is fully operational.',
    database: global.useFallbackDB ? 'Fallback Local JSON' : 'MongoDB Standard'
  });
});

// Route registration
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/gap-analysis', gapAnalysisRoutes);
app.use('/api/role-analysis', roleAnalysisRoutes);
app.use('/api/recruitment', recruitmentRoutes);
app.use('/api/training', trainingRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/leaves', leaveRoutes);

// Generic global error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.message);
  res.status(500).json({ success: false, message: 'Internal Server Error. Please contact support.' });
});

// Bind and listen
app.listen(PORT, () => {
  console.log(`\n🚀 HR Insight Hub Server running in ${process.env.NODE_ENV || 'development'} mode.`);
  console.log(`🔗 API Endpoint: http://localhost:${PORT}`);
  console.log(`🏥 Health Status: http://localhost:${PORT}/api/health\n`);
});
