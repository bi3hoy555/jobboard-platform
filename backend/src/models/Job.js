const mongoose = require('mongoose');
const slugify = require('slugify');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true },
  employer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  description: { type: String, required: true },
  requirements: [{ type: String }],
  responsibilities: [{ type: String }],
  skills: [{ type: String }],
  category: { type: String, required: true, enum: ['Technology', 'Marketing', 'Design', 'Finance', 'Healthcare', 'Education', 'Engineering', 'Sales', 'HR', 'Other'] },
  type: { type: String, enum: ['full-time', 'part-time', 'contract', 'freelance', 'internship'], default: 'full-time' },
  location: { type: String, required: true },
  isRemote: { type: Boolean, default: false },
  salaryMin: { type: Number },
  salaryMax: { type: Number },
  salaryCurrency: { type: String, default: 'EGP' },
  experience: { type: String, enum: ['entry', 'junior', 'mid', 'senior', 'lead'] },
  education: { type: String },
  status: { type: String, enum: ['active', 'closed', 'draft'], default: 'active' },
  deadline: { type: Date },
  views: { type: Number, default: 0 },
  applicationsCount: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

jobSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Date.now();
  }
  next();
});

module.exports = mongoose.model('Job', jobSchema);
