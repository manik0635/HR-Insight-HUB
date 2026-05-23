import mongoose from 'mongoose';

const RoleSchema = new mongoose.Schema({
  _id: { type: String, default: () => `role_${new mongoose.Types.ObjectId().toString()}` },
  title: { type: String, required: true },
  departmentId: { type: String, required: true },
  description: { type: String },
  requiredSkills: [{
    skillName: { type: String, required: true },
    minimumLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], default: 'Beginner' }
  }],
  experienceRequired: { type: Number, default: 0 },
  responsibilities: [{ type: String }],
  salaryRange: {
    min: { type: Number },
    max: { type: Number }
  }
});

export default mongoose.models.Role || mongoose.model('Role', RoleSchema);
