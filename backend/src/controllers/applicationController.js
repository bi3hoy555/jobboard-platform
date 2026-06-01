const Application = require('../models/Application');
const Job = require('../models/Job');

exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job || job.status !== 'active') {
      return res.status(400).json({ success: false, message: 'Job not found or closed.' });
    }

    const existing = await Application.findOne({ job: req.params.jobId, applicant: req.user._id });
    if (existing) return res.status(400).json({ success: false, message: 'You already applied for this job.' });

    const application = await Application.create({
      job: req.params.jobId,
      applicant: req.user._id,
      employer: job.employer,
      coverLetter: req.body.coverLetter,
      cvFile: req.file ? req.file.path : req.user.cvFile,
    });

    job.applicationsCount += 1;
    await job.save();

    res.status(201).json({ success: true, message: 'Application submitted successfully!', application });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ success: false, message: 'Already applied.' });
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate({ path: 'job', populate: { path: 'employer', select: 'companyName companyLogo' } })
      .sort('-appliedAt');
    res.json({ success: true, count: applications.length, applications });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getJobApplications = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found.' });
    if (job.employer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    const { status } = req.query;
    const query = { job: req.params.jobId };
    if (status) query.status = status;

    const applications = await Application.find(query)
      .populate('applicant', 'name email phone title experience skills location cvFile')
      .sort('-appliedAt');

    res.json({ success: true, count: applications.length, applications });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  const { status, notes } = req.body;
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    if (application.employer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    application.status = status;
    if (notes) application.notes = notes;
    await application.save();
    res.json({ success: true, message: 'Application status updated.', application });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.withdrawApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    if (application.applicant.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    application.status = 'withdrawn';
    await application.save();
    res.json({ success: true, message: 'Application withdrawn.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
