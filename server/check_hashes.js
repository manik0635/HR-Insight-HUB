import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/hr_insight_hub';

async function run() {
  await mongoose.connect(uri);
  const users = await User.find({});
  console.log('--- USER PASSWORDS IN MONGODB ---');
  users.forEach(u => {
    console.log(`- ID: ${u._id}, Email: ${u.email}, Hash: ${u.passwordHash}`);
  });
  console.log('---------------------------------');
  await mongoose.connection.close();
}

run().catch(console.error);
