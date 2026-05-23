import mongoose from 'mongoose';

const EmployeeSchema = new mongoose.Schema({
  _id: { type: String, default: () => `emp_${new mongoose.Types.ObjectId().toString()}` },
  userId: { type: String, ref: 'User', default: null },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  departmentId: { type: String, required: true }, // Mapped to dept _id
  currentRole: { type: String, required: true },
  performanceScore: { type: Number, default: 3.0 },
  experienceYears: { type: Number, default: 0 },
  skills: [{
    skillName: { type: String, required: true },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], default: 'Beginner' }
  }],
  resumeUrl: { type: String, default: '' },
  education: [{
    degree: { type: String },
    school: { type: String },
    year: { type: Number }
  }],
  attendance: [{
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ['Present', 'Absent', 'Leave'], default: 'Present' }
  }],
  roleReadinessScore: { type: Number, default: 0 },
  attritionRisk: { type: Number, default: 10 },
  promotionReady: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Employee || mongoose.model('Employee', EmployeeSchema);
