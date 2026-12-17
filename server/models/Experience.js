import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema({
  type: { type: String, enum: ['work', 'education', 'certification', 'milestone'], required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  company: { type: String, default: '' },
  location: { type: String, default: '' },
  startDate: { type: String, required: true },
  endDate: { type: String, default: '' },
  current: { type: Boolean, default: false },
  description: { type: String, default: '' },
  gpa: { type: String, default: '' },
  board: { type: String, default: '' },
  group: { type: String, default: '' },
  coursework: [{ type: String }],
  skills: [{ type: String }],
  highlight: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Experience', experienceSchema);
