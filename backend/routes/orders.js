const express = require('express');
const router = express.Router();
const { createOrder, getBuyerOrders, getFarmerOrders, updateOrderStatus, getAllOrders } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('buyer'), createOrder);
router.get('/buyer', protect, authorize('buyer'), getBuyerOrders);
router.get('/farmer', protect, authorize('farmer'), getFarmerOrders);
router.get('/all', protect, authorize('municipal'), getAllOrders);
router.put('/:id/status', protect, authorize('farmer'), updateOrderStatus);

module.exports = router;
