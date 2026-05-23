import mongoose from 'mongoose';

const TrainingSchema = new mongoose.Schema({
  _id: { type: String, default: () => `trn_${new mongoose.Types.ObjectId().toString()}` },
  title: { type: String, required: true },
  description: { type: String },
  skillsTargeted: [{ type: String }],
  durationHours: { type: Number, default: 0 },
  resources: [{
    type: { type: String }, // e.g. Video, Doc
    url: { type: String },
    title: { type: String }
  }],
  assignedEmployees: [{
    employeeId: { type: String, required: true },
    progress: { type: Number, default: 0 },
    completed: { type: Boolean, default: false },
    completionDate: { type: Date }
  }]
});

export default mongoose.models.Training || mongoose.model('Training', TrainingSchema);
