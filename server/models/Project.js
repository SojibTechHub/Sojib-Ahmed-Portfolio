import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  subtitle: { type: String, default: '' },
  description: { type: String, required: true, maxlength: 1000 },
  longDescription: { type: String, default: '' },
  problem: { type: String, default: '' },
  solution: { type: String, default: '' },
  role: { type: String, default: 'Full-Stack Developer' },
  year: { type: String, default: '2026' },
  techStack: [{ type: String }],
  features: [{ type: String }],
  thumbnail: { type: String, default: '' },
  image: { type: String, default: '' },
  images: [{ type: String }],
  liveUrl: { type: String, default: '' },
  githubUrl: { type: String, default: '' },
  docsUrl: { type: String, default: '' },
  caseStudyUrl: { type: String, default: '' },
  challenges: { type: String, default: '' },
  improvements: { type: String, default: '' },
  credentials: {
    user: { type: String, default: '' },
    admin: { type: String, default: '' },
  },
  color: { type: String, default: '#06B6D4' },
  accentColor: { type: String, default: '#7C3AED' },
  category: {
    type: String,
    enum: ['full-stack', 'frontend', 'backend', 'fullstack', 'api', 'opensource', 'mobile'],
    default: 'full-stack',
  },
  featured: { type: Boolean, default: false },
  visible: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

projectSchema.pre('save', function (next) {
  if (!this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  if (!this.image && this.thumbnail) this.image = this.thumbnail;
  if (!this.thumbnail && this.image) this.thumbnail = this.image;
  next();
});

export default mongoose.model('Project', projectSchema);
