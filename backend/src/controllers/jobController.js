const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

exports.getJobs = async (req, res) => {
  try {
    const { search, category, type, location, experience, remote, minSalary, maxSalary, page = 1, limit = 12, sort = '-createdAt' } = req.query;
    const query = { status: 'active' };

    if (search) query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { skills: { $in: [new RegExp(search, 'i')] } },
    ];
    if (category) query.category = category;
    if (type) query.type = type;
    if (location) query.location = { $regex: location, $options: 'i' };
    if (experience) query.experience = experience;
    if (remote === 'true') query.isRemote = true;
    if (minSalary) query.salaryMin = { $gte: Number(minSalary) };
    if (maxSalary) query.salaryMax = { $lte: Number(maxSalary) };

    const total = await Job.countDocuments(query);
    const jobs = await Job.find(query, '-description -requirements -responsibilities')
      .populate('employer', 'name companyName companyLogo location industry')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), jobs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id })
      .populate('employer', 'name companyName companyLogo companyWebsite location industry companySize');
    if (!job) return res.status(404).json({ success: false, message: 'Job not found.' });
    job.views += 1;
    await job.save();
    res.json({ success: true, job });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, employer: req.user._id });
    res.status(201).json({ success: true, message: 'Job posted successfully.', job });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found.' });
    if (job.employer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    Object.assign(job, req.body);
    await job.save();
    res.json({ success: true, job });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found.' });
    if (job.employer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    await job.deleteOne();
    await Application.deleteMany({ job: req.params.id });
    res.json({ success: true, message: 'Job deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user._id }).sort('-createdAt');
    res.json({ success: true, count: jobs.length, jobs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleSaveJob = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const jobId = req.params.id;
    const saved = user.savedJobs.includes(jobId);
    if (saved) user.savedJobs = user.savedJobs.filter(id => id.toString() !== jobId);
    else user.savedJobs.push(jobId);
    await user.save();
    res.json({ success: true, saved: !saved, message: saved ? 'Job removed from saved.' : 'Job saved.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments({ status: 'active' });
    const totalEmployers = await User.countDocuments({ role: 'employer' });
    const totalJobseekers = await User.countDocuments({ role: 'jobseeker' });
    const totalApplications = await Application.countDocuments();
    const categoryStats = await Job.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]);
    const typeStats = await Job.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }]);

    res.json({ success: true, stats: { totalJobs, totalEmployers, totalJobseekers, totalApplications, categoryStats, typeStats } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
