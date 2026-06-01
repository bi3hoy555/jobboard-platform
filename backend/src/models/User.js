const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ['jobseeker', 'employer', 'admin'], default: 'jobseeker' },
  phone: { type: String },
  location: { type: String },
  avatar: { type: String, default: '' },
  isActive: { type: Boolean, default: true },

  // Jobseeker fields
  title: { type: String }, // e.g. "Backend Developer"
  bio: { type: String },
  skills: [{ type: String }],
  experience: { type: String, enum: ['entry', 'junior', 'mid', 'senior', 'lead'], default: 'entry' },
  cvFile: { type: String }, // uploaded CV path
  savedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Job' }],

  // Employer fields
  companyName: { type: String },
  companyLogo: { type: String },
  companyWebsite: { type: String },
  companySize: { type: String },
  industry: { type: String },
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (pwd) {
  return await bcrypt.compare(pwd, this.password);
};

module.exports = mongoose.model('User', userSchema);
