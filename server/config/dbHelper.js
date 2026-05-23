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
import Inquiry from '../models/Inquiry.js';
import Leave from '../models/Leave.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FALLBACK_DIR = path.join(__dirname, '..', 'data', 'fallback');

// Mapping Model Names to Mongoose Models & Fallback files
const modelMapping = {
  User: { model: User, file: 'users.json' },
  Employee: { model: Employee, file: 'employees.json' },
  Role: { model: Role, file: 'roles.json' },
  Department: { model: Department, file: 'departments.json' },
  Training: { model: Training, file: 'trainings.json' },
  Application: { model: Application, file: 'applications.json' },
  Feedback: { model: Feedback, file: 'feedback.json' },
  Notification: { model: Notification, file: 'notifications.json' },
  Skill: { model: Skill, file: 'skills.json' },
  Inquiry: { model: Inquiry, file: 'inquiries.json' },
  Leave: { model: Leave, file: 'leaves.json' }
};

// JSON Helper Functions
function readJSON(fileName) {
  const filePath = path.join(FALLBACK_DIR, fileName);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
    return [];
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function writeJSON(fileName, data) {
  const filePath = path.join(FALLBACK_DIR, fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// Unified Repository Interface
const dbHelper = {
  /**
   * Find multiple documents
   */
  find: async (modelName, query = {}) => {
    if (!global.useFallbackDB) {
      return modelMapping[modelName].model.find(query);
    }
    
    // JSON Fallback logic
    const data = readJSON(modelMapping[modelName].file);
    return data.filter(item => {
      for (let key in query) {
        if (query[key] !== undefined && item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    });
  },

  /**
   * Find a single document
   */
  findOne: async (modelName, query = {}) => {
    if (!global.useFallbackDB) {
      return modelMapping[modelName].model.findOne(query);
    }
    
    const data = readJSON(modelMapping[modelName].file);
    return data.find(item => {
      for (let key in query) {
        if (query[key] !== undefined && item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    }) || null;
  },

  /**
   * Find document by ID
   */
  findById: async (modelName, id) => {
    if (!global.useFallbackDB) {
      return modelMapping[modelName].model.findById(id);
    }
    
    const data = readJSON(modelMapping[modelName].file);
    return data.find(item => item._id === id) || null;
  },

  /**
   * Create a new document
   */
  create: async (modelName, docData) => {
    if (!global.useFallbackDB) {
      return modelMapping[modelName].model.create(docData);
    }
    
    const file = modelMapping[modelName].file;
    const data = readJSON(file);
    const newDoc = {
      _id: docData._id || `${modelName.toLowerCase().substring(0, 3)}_${Date.now()}`,
      ...docData,
      createdAt: docData.createdAt || new Date().toISOString()
    };
    
    data.push(newDoc);
    writeJSON(file, data);
    return newDoc;
  },

  /**
   * Update document by ID
   */
  findByIdAndUpdate: async (modelName, id, updateData, options = { new: true }) => {
    if (!global.useFallbackDB) {
      return modelMapping[modelName].model.findByIdAndUpdate(id, updateData, options);
    }
    
    const file = modelMapping[modelName].file;
    const data = readJSON(file);
    const idx = data.findIndex(item => item._id === id);
    if (idx === -1) return null;
    
    const updatedDoc = {
      ...data[idx],
      ...updateData
    };
    
    data[idx] = updatedDoc;
    writeJSON(file, data);
    return updatedDoc;
  },

  /**
   * Delete document by ID
   */
  findByIdAndDelete: async (modelName, id) => {
    if (!global.useFallbackDB) {
      return modelMapping[modelName].model.findByIdAndDelete(id);
    }
    
    const file = modelMapping[modelName].file;
    const data = readJSON(file);
    const idx = data.findIndex(item => item._id === id);
    if (idx === -1) return null;
    
    const deleted = data[idx];
    const filtered = data.filter(item => item._id !== id);
    writeJSON(file, filtered);
    return deleted;
  }
};

export default dbHelper;
