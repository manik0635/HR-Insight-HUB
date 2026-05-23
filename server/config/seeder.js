import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Mongoose Models
import User from '../models/User.js';
import Employee from '../models/Employee.js';
import Role from '../models/Role.js';
import Department from '../models/Department.js';
import Training from '../models/Training.js';
import Application from '../models/Application.js';
import Feedback from '../models/Feedback.js';
import Notification from '../models/Notification.js';
import Skill from '../models/Skill.js';
import Leave from '../models/Leave.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FALLBACK_DIR = path.join(__dirname, '..', 'data', 'fallback');

function readJSON(file) {
  const filePath = path.join(FALLBACK_DIR, file);
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

export async function seedDatabase() {
  try {
    const oldSeed = await User.findOne({ email: 'manik@hrinsight.com' });
    const hasNewSeed = await User.findOne({ email: 'maniktyagi79@gmail.com', _id: 'usr_emp_001' });
    const leaveCount = await Leave.countDocuments({});
    if (!oldSeed && hasNewSeed && leaveCount > 0) {
      console.log('📁 MongoDB standard database already populated with evaluator profiles. Skipping auto-seed.');
      return;
    }

    console.log('\n🌱 MongoDB evaluator profiles not found. Performing a clean database seed...');

    // Clear existing collections to ensure perfect structural consistency and prevent duplicate key violations
    await User.deleteMany({});
    await Employee.deleteMany({});
    await Role.deleteMany({});
    await Department.deleteMany({});
    await Training.deleteMany({});
    await Application.deleteMany({});
    await Feedback.deleteMany({});
    await Notification.deleteMany({});
    await Skill.deleteMany({});
    await Leave.deleteMany({});

    // Load data from fallback JSON files
    const users = readJSON('users.json');
    const employees = readJSON('employees.json');
    const roles = readJSON('roles.json');
    const departments = readJSON('departments.json');
    const trainings = readJSON('trainings.json');
    const applications = readJSON('applications.json');
    const feedback = readJSON('feedback.json');
    const notifications = readJSON('notifications.json');
    const skills = readJSON('skills.json');
    const leaves = readJSON('leaves.json');

    // Seed User collection
    if (users.length > 0) {
      await User.insertMany(users);
      console.log(`✅ Seeded ${users.length} Users successfully.`);
    }

    // Seed Employee collection
    if (employees.length > 0) {
      await Employee.insertMany(employees);
      console.log(`✅ Seeded ${employees.length} Employees successfully.`);
    }

    // Seed Role collection
    if (roles.length > 0) {
      await Role.insertMany(roles);
      console.log(`✅ Seeded ${roles.length} Roles successfully.`);
    }

    // Seed Department collection
    if (departments.length > 0) {
      await Department.insertMany(departments);
      console.log(`✅ Seeded ${departments.length} Departments successfully.`);
    }

    // Seed Training collection
    if (trainings.length > 0) {
      await Training.insertMany(trainings);
      console.log(`✅ Seeded ${trainings.length} Trainings successfully.`);
    }

    // Seed Application collection
    if (applications.length > 0) {
      await Application.insertMany(applications);
      console.log(`✅ Seeded ${applications.length} Applications successfully.`);
    }

    // Seed Feedback collection
    if (feedback.length > 0) {
      await Feedback.insertMany(feedback);
      console.log(`✅ Seeded ${feedback.length} Feedbacks successfully.`);
    }

    // Seed Notification collection
    if (notifications.length > 0) {
      await Notification.insertMany(notifications);
      console.log(`✅ Seeded ${notifications.length} Notifications successfully.`);
    }

    // Seed Skill collection
    if (skills.length > 0) {
      await Skill.insertMany(skills);
      console.log(`✅ Seeded ${skills.length} Skills successfully.`);
    }

    // Seed Leave collection
    if (leaves.length > 0) {
      await Leave.insertMany(leaves);
      console.log(`✅ Seeded ${leaves.length} Leaves successfully.`);
    }

    console.log('🎉 MongoDB standard database seeding completed successfully!\n');

  } catch (error) {
    console.error('❌ Error seeding standard MongoDB database:', error.message);
  }
}
