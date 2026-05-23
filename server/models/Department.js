import mongoose from 'mongoose';

const DepartmentSchema = new mongoose.Schema({
  _id: { type: String, default: () => `dept_${new mongoose.Types.ObjectId().toString()}` },
  name: { type: String, required: true, unique: true },
  managerId: { type: String }, // Mapped to emp _id
  budget: { type: Number, default: 0 }
});

export default mongoose.models.Department || mongoose.model('Department', DepartmentSchema);
