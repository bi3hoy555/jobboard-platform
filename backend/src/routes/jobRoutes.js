const express = require('express');
const router = express.Router();
const { getJobs, getJob, createJob, updateJob, deleteJob, getMyJobs, toggleSaveJob, getStats } = require('../controllers/jobController');
const { applyJob, getJobApplications } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');
const { uploadCV } = require('../middleware/upload');

router.get('/', getJobs);
router.get('/stats', getStats);
router.get('/my', protect, authorize('employer', 'admin'), getMyJobs);
router.get('/:id', getJob);
router.post('/', protect, authorize('employer', 'admin'), createJob);
router.put('/:id', protect, authorize('employer', 'admin'), updateJob);
router.delete('/:id', protect, authorize('employer', 'admin'), deleteJob);
router.post('/:id/save', protect, authorize('jobseeker'), toggleSaveJob);
router.post('/:jobId/apply', protect, authorize('jobseeker'), uploadCV, applyJob);
router.get('/:jobId/applications', protect, authorize('employer', 'admin'), getJobApplications);

module.exports = router;
