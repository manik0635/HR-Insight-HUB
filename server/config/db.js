import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { seedDatabase } from './seeder.js';

dotenv.config();

global.useFallbackDB = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/hr_insight_hub';
  
  try {
    console.log('Attempting connection to MongoDB...');
    // Set a small connection timeout so we don't block the server startup for long if MongoDB is not running
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log('Successfully connected to MongoDB!');
    global.useFallbackDB = false;
    
    // Auto-seed MongoDB on successful startup if empty
    await seedDatabase();
  } catch (error) {
    console.warn('\n⚠️  MongoDB connection failed:', error.message);
    console.warn('🔄 Switching dynamically to Local Fallback JSON Database layer.\n');
    global.useFallbackDB = true;
  }
}
