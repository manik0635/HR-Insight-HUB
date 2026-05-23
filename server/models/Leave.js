import mongoose from 'mongoose';

const LeaveSchema = new mongoose.Schema({
  _id: { type: String, default: () => `lev_${new mongoose.Types.ObjectId().toString()}` },
  employeeId: { type: String, ref: 'Employee', required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  leaveType: { 
    type: String, 
    enum: ['Annual', 'Casual', 'Sick', 'Maternity', 'Paternity', 'LWP'], 
    default: 'Annual' 
  },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  days: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['Pending Approval', 'Approved', 'Rejected', 'Cancelled'], 
    default: 'Pending Approval' 
  },
  comments: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Leave || mongoose.model('Leave', LeaveSchema);
