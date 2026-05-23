import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  _id: { type: String, default: () => `usr_${new mongoose.Types.ObjectId().toString()}` },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['Admin', 'HR', 'Employee'], default: 'Employee' },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
