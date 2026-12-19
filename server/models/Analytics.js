import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'global' },
    pageViews: { type: Number, default: 0 },
    projectViews: { type: Number, default: 0 },
    resumeClicks: { type: Number, default: 0 },
    certificateViews: { type: Number, default: 0 },
    projectBreakdown: {
      type: Map,
      of: Number,
      default: {},
    },
  },
  { timestamps: true }
);

export default mongoose.model('Analytics', analyticsSchema);
