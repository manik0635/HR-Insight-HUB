import mongoose from 'mongoose';
import User from '../../server/models/User.js';
import dotenv from 'dotenv';
dotenv.config({ path: '../../server/.env' });

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/hr_insight_hub';

async function run() {
  await mongoose.connect(uri);
  
  // Update Komal Singh's role to Employee (Worker)
  const result = await User.updateOne(
    { email: 'komalsingh79@gmail.com' },
    { $set: { role: 'Employee' } }
  );
  
  console.log('Update result for Komal Singh:', result);
  
  await mongoose.connection.close();
}

run().catch(console.error);
