import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  iconName: { type: String, default: '' },
  category: {
    type: String,
    enum: ['frontend', 'backend', 'database', 'devops', 'ai-services', 'tools'],
    required: true,
  },
  description: { type: String, default: '' },
  experienceLevel: { type: String, default: 'Advanced' },
  repoProof: { type: String, default: '' },
  color: { type: String, default: '#38bdf8' },
  proficiency: { type: Number, min: 0, max: 100, default: 85 },
  yearsExp: { type: Number, default: 0 },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Skill', skillSchema);
