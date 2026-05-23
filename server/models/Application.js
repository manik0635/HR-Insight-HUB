import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema({
  _id: { type: String, default: () => `app_${new mongoose.Types.ObjectId().toString()}` },
  roleId: { type: String, required: true },
  candidateName: { type: String, required: true },
  candidateEmail: { type: String, required: true },
  skills: [{ type: String }],
  experienceYears: { type: Number, default: 0 },
  resumeText: { type: String },
  matchScore: { type: Number, default: 0 },
  status: { type: String, enum: ['Applied', 'Shortlisted', 'Interviewing', 'Hired', 'Rejected'], default: 'Applied' },
  interviewDate: { type: Date }
});

export default mongoose.models.Application || mongoose.model('Application', ApplicationSchema);
