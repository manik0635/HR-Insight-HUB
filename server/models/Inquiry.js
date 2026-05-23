import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema({
  _id: { type: String, default: () => `inq_${new mongoose.Types.ObjectId().toString()}` },
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
