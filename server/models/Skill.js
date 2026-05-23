import mongoose from 'mongoose';

const SkillSchema = new mongoose.Schema({
  _id: { type: String },
  name: { type: String, required: true, unique: true },
  category: { type: String, enum: ['Technical', 'Soft', 'Management'], default: 'Technical' }
});

export default mongoose.models.Skill || mongoose.model('Skill', SkillSchema);
