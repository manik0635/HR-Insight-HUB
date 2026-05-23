import mongoose from 'mongoose';

const NotificationSchema = new mongoose.Schema({
  _id: { type: String, default: () => `notif_${new mongoose.Types.ObjectId().toString()}` },
  userId: { type: String, required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['Training', 'Alert', 'System', 'Recruitment', 'Leave'], default: 'System' },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Notification || mongoose.model('Notification', NotificationSchema);
