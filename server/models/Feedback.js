import mongoose from 'mongoose';

const FeedbackSchema = new mongoose.Schema({
  _id: { type: String, default: () => `fb_${new mongoose.Types.ObjectId().toString()}` },
  employeeId: { type: String, required: true },
  reviewerId: { type: String, required: true },
  type: { type: String, enum: ['Manager', 'Peer', 'Self'], default: 'Self' },
  ratings: {
    execution: { type: Number, default: 3 },
    collaboration: { type: Number, default: 3 },
    communication: { type: Number, default: 3 },
    technical: { type: Number, default: 3 }
  },
  comments: { type: String },
  period: { type: String }
});

export default mongoose.models.Feedback || mongoose.model('Feedback', FeedbackSchema);
