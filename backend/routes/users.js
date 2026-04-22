const express = require('express');
const router = express.Router();
const { updateProfile, getAllFarmers, getAllUsers, getFarmerEarnings } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.put('/profile', protect, updateProfile);
router.get('/farmers', getAllFarmers);
router.get('/all', protect, authorize('municipal'), getAllUsers);
router.get('/earnings', protect, authorize('farmer'), getFarmerEarnings);

module.exports = router;
