const express = require('express');
const router = express.Router();
const { getMyApplications, updateApplicationStatus, withdrawApplication } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

router.get('/my', protect, authorize('jobseeker'), getMyApplications);
router.put('/:id/status', protect, authorize('employer', 'admin'), updateApplicationStatus);
router.put('/:id/withdraw', protect, authorize('jobseeker'), withdrawApplication);

module.exports = router;
