const express = require('express');
const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct, addReview, getFarmerProducts } = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getProducts);
router.get('/my', protect, authorize('farmer'), getFarmerProducts);
router.get('/:id', getProduct);
router.post('/', protect, authorize('farmer'), upload.single('image'), createProduct);
router.put('/:id', protect, authorize('farmer'), upload.single('image'), updateProduct);
router.delete('/:id', protect, authorize('farmer'), deleteProduct);
router.post('/:id/review', protect, authorize('buyer'), addReview);

module.exports = router;
