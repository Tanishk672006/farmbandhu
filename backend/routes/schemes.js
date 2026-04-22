const express = require('express');
const router = express.Router();
const { getSchemes, createScheme, updateScheme, deleteScheme } = require('../controllers/schemeController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getSchemes);
router.post('/', protect, authorize('municipal'), createScheme);
router.put('/:id', protect, authorize('municipal'), updateScheme);
router.delete('/:id', protect, authorize('municipal'), deleteScheme);

module.exports = router;
