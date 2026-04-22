const express = require('express');
const router = express.Router();
const { createComplaint, getComplaints, resolveComplaint, getUserComplaints } = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createComplaint);
router.get('/', protect, authorize('municipal'), getComplaints);
router.get('/my', protect, getUserComplaints);
router.put('/:id/resolve', protect, authorize('municipal'), resolveComplaint);

module.exports = router;
