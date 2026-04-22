const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

const {
  predictPrice, demandAnalysis, cropSuggestion, imageQuality,
  diseaseDetection, farmingChat, weatherSuggestions,
  categorizeComplaint, complaintAssistant, recommendations, priceComparison, priceFairness,
  complaintPriority, complaintSummary, duplicateDetection, trendInsights,
  fraudDetection, priceMonitoring
} = require('../controllers/aiController');

// ── FARMER ROUTES (auth required) ──
router.get('/predict-price', protect, predictPrice);
router.get('/demand', protect, demandAnalysis);
router.get('/crop-suggestion', protect, cropSuggestion);
router.get('/image-quality', protect, imageQuality);
router.post('/disease-detection', protect, diseaseDetection);
router.post('/farming-chat', protect, farmingChat);
router.get('/weather-suggestions', protect, weatherSuggestions);

// ── BUYER ROUTES ──
router.post('/categorize-complaint', protect, categorizeComplaint);
router.post('/complaint-assistant', protect, complaintAssistant);
router.get('/recommendations', recommendations);
router.get('/price-comparison', priceComparison);
router.get('/price-fairness', protect, priceFairness);

// ── MUNICIPAL ROUTES ──
router.get('/complaint-priority', protect, complaintPriority);
router.get('/complaint-summary', protect, complaintSummary);
router.get('/duplicate-detection', protect, duplicateDetection);
router.get('/trend-insights', protect, trendInsights);
router.get('/fraud-detection', fraudDetection);
router.get('/price-monitoring', priceMonitoring);

module.exports = router;
