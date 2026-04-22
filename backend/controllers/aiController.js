const Product = require('../models/Product');
const Order = require('../models/Order');
const Complaint = require('../models/Complaint');

// ─────────────────────────────────────────────
// SHARED HELPERS
// ─────────────────────────────────────────────

const CROP_DISEASES = {
  yellow: { disease: 'Nitrogen Deficiency / Yellow Mosaic Virus', treatment: 'Apply urea fertilizer (46-0-0). Spray neem oil solution weekly. Remove infected leaves.' },
  brown: { disease: 'Leaf Blight / Rust Disease', treatment: 'Apply copper-based fungicide. Ensure proper drainage. Avoid overhead irrigation.' },
  black: { disease: 'Black Rot / Sooty Mold', treatment: 'Remove infected parts. Apply mancozeb fungicide. Improve air circulation.' },
  white: { disease: 'Powdery Mildew', treatment: 'Spray sulfur-based fungicide. Reduce humidity. Apply potassium bicarbonate solution.' },
  spot: { disease: 'Leaf Spot Disease', treatment: 'Apply chlorothalonil fungicide. Avoid wetting leaves. Rotate crops next season.' },
  wilt: { disease: 'Fusarium / Bacterial Wilt', treatment: 'Remove wilted plants. Solarize soil. Use resistant varieties next season.' },
  rot: { disease: 'Root / Stem Rot', treatment: 'Improve drainage. Apply Trichoderma bio-fungicide. Reduce watering frequency.' },
  curl: { disease: 'Leaf Curl Virus (Whitefly transmitted)', treatment: 'Control whiteflies with imidacloprid spray. Remove infected plants. Use reflective mulch.' },
  hole: { disease: 'Caterpillar / Insect Damage', treatment: 'Apply neem-based pesticide. Use pheromone traps. Spray Bt (Bacillus thuringiensis).' },
  dry: { disease: 'Drought Stress / Tip Burn', treatment: 'Increase irrigation frequency. Apply mulch to retain moisture. Add potassium fertilizer.' }
};

function detectDisease(description) {
  const text = description.toLowerCase();
  for (const [keyword, info] of Object.entries(CROP_DISEASES)) {
    if (text.includes(keyword)) return { healthy: false, ...info };
  }
  if (text.includes('healthy') || text.includes('green') || text.includes('good') || text.includes('normal')) {
    return { healthy: true, disease: 'No disease detected', treatment: 'Crop looks healthy! Continue regular care: proper irrigation, balanced fertilizer, and periodic inspection.' };
  }
  return { healthy: false, disease: 'Possible disease detected', treatment: 'Take a clear photo and consult your local agricultural officer. Apply general neem oil spray as precaution.' };
}

function classifyComplaintCategory(message) {
  const msg = message.toLowerCase();
  if (msg.includes('road') || msg.includes('pothole') || msg.includes('street')) return 'Road';
  if (msg.includes('water') || msg.includes('pipe') || msg.includes('leakage') || msg.includes('supply')) return 'Water';
  if (msg.includes('garbage') || msg.includes('waste') || msg.includes('trash') || msg.includes('dump')) return 'Garbage';
  if (msg.includes('electricity') || msg.includes('light') || msg.includes('power') || msg.includes('electric')) return 'Electricity';
  if (msg.includes('price') || msg.includes('overcharge') || msg.includes('expensive')) return 'Pricing';
  if (msg.includes('quality') || msg.includes('bad') || msg.includes('rotten') || msg.includes('damaged')) return 'Quality';
  if (msg.includes('delivery') || msg.includes('late') || msg.includes('delay')) return 'Delivery';
  if (msg.includes('fraud') || msg.includes('scam') || msg.includes('fake')) return 'Fraud';
  if (msg.includes('payment') || msg.includes('refund') || msg.includes('money')) return 'Payment';
  return 'Other';
}

function getComplaintPriority(message) {
  const msg = message.toLowerCase();
  const highKeywords = ['accident', 'fire', 'flood', 'leakage', 'burst', 'emergency', 'urgent', 'danger', 'injury', 'death', 'collapse'];
  const medKeywords = ['broken', 'damaged', 'not working', 'issue', 'problem', 'complaint', 'delay', 'missing'];
  if (highKeywords.some(k => msg.includes(k))) return 'High';
  if (medKeywords.some(k => msg.includes(k))) return 'Medium';
  return 'Low';
}

// ─────────────────────────────────────────────
// FARMER AI FEATURES
// ─────────────────────────────────────────────

// Price prediction
exports.predictPrice = async (req, res) => {
  try {
    const { cropName } = req.query;
    const products = await Product.find({ name: { $regex: cropName || '', $options: 'i' } });
    if (!products.length) return res.json({ suggestedPrice: null, message: 'No data available' });
    const avg = products.reduce((s, p) => s + (p.price || 0), 0) / products.length;
    res.json({
      suggestedPrice: Math.round(avg),
      min: Math.min(...products.map(p => p.price || 0)),
      max: Math.max(...products.map(p => p.price || 0)),
      sampleSize: products.length
    });
  } catch (err) {
    res.status(500).json({ suggestedPrice: null, message: 'Error' });
  }
};

// Demand analysis
exports.demandAnalysis = async (req, res) => {
  try {
    const products = await Product.find().sort({ orderCount: -1 }).limit(10);
    res.json(products.map(p => ({ name: p.name, orderCount: p.orderCount || 0, category: p.category || 'General' })));
  } catch (err) {
    res.status(500).json([]);
  }
};

// Crop suggestion
exports.cropSuggestion = async (req, res) => {
  try {
    const { season, soil, location } = req.query;
    const suggestions = {
      summer: [
        { crop: 'Watermelon', reason: 'Thrives in heat, high demand in summer' },
        { crop: 'Cucumber', reason: 'Fast growing, good market price' },
        { crop: 'Tomato', reason: 'Year-round demand, good profit' }
      ],
      winter: [
        { crop: 'Wheat', reason: 'Staple crop, stable government pricing' },
        { crop: 'Peas', reason: 'High demand in winter, good export value' },
        { crop: 'Spinach', reason: 'Quick harvest cycle, low investment' }
      ],
      monsoon: [
        { crop: 'Rice', reason: 'Ideal for monsoon, high water availability' },
        { crop: 'Maize', reason: 'Good for animal feed and food market' },
        { crop: 'Soybean', reason: 'Nitrogen-fixing, improves soil health' }
      ],
      spring: [
        { crop: 'Potato', reason: 'High demand, good storage life' },
        { crop: 'Onion', reason: 'Essential vegetable, stable prices' },
        { crop: 'Garlic', reason: 'High value crop, long shelf life' }
      ]
    };
    const key = (season || 'summer').toLowerCase();
    const crops = suggestions[key] || suggestions['summer'];
    res.json({ season: key, soil: soil || 'general', location: location || 'general', crops });
  } catch (err) {
    res.status(500).json({ crops: [] });
  }
};

// Crop disease detection
exports.diseaseDetection = async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) return res.status(400).json({ message: 'Please describe the crop issue' });
    const result = detectDisease(description);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Error analyzing crop' });
  }
};

// Smart farming chatbot
exports.farmingChat = async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ message: 'Please enter a question' });
    const q = query.toLowerCase();
    let response = '';

    if (q.includes('fertilizer') || q.includes('urea') || q.includes('npk')) {
      response = '🌱 Fertilizer Guide:\n• NPK 10-26-26 for flowering stage\n• Urea (46-0-0) for leafy growth\n• DAP for root development\n• Apply every 3-4 weeks\n• Always water after applying fertilizer';
    } else if (q.includes('irrigation') || q.includes('water') || q.includes('watering')) {
      response = '💧 Irrigation Tips:\n• Water early morning (6-8 AM) or evening (5-7 PM)\n• Avoid midday watering (evaporation loss)\n• Check soil moisture before watering\n• Drip irrigation saves 40% water\n• Monsoon crops need less irrigation';
    } else if (q.includes('pest') || q.includes('insect') || q.includes('bug')) {
      response = '🐛 Pest Control:\n• Use neem oil spray (5ml/liter) weekly\n• Install yellow sticky traps\n• Spray Bt for caterpillars\n• Avoid pesticides during flowering\n• Use pheromone traps for moths';
    } else if (q.includes('soil') || q.includes('ph') || q.includes('compost')) {
      response = '🌍 Soil Health:\n• Ideal pH: 6.0-7.0 for most crops\n• Add compost every season\n• Vermicompost improves soil structure\n• Crop rotation prevents nutrient depletion\n• Test soil every 2 years';
    } else if (q.includes('harvest') || q.includes('when to') || q.includes('ready')) {
      response = '🌾 Harvest Tips:\n• Harvest in early morning for freshness\n• Check crop maturity indicators\n• Use clean, sharp tools\n• Handle produce gently to avoid bruising\n• Store in cool, dry place immediately';
    } else if (q.includes('weather') || q.includes('rain') || q.includes('temperature')) {
      response = '🌤️ Weather Advisory:\n• Cover crops before heavy rain\n• Delay spraying if rain expected in 4 hours\n• High humidity = fungal disease risk\n• Frost warning: cover with plastic sheets\n• Hot weather: increase irrigation frequency';
    } else if (q.includes('seed') || q.includes('sowing') || q.includes('planting')) {
      response = '🌱 Sowing Guide:\n• Use certified seeds for better yield\n• Treat seeds with fungicide before sowing\n• Maintain proper row spacing\n• Sow at correct depth (2-3x seed size)\n• Ensure good soil moisture at sowing';
    } else {
      response = `🤖 Farming Assistant:\nI can help you with:\n• Fertilizer usage and timing\n• Irrigation scheduling\n• Pest and disease control\n• Soil health management\n• Harvest timing\n• Weather-based advice\n\nPlease ask a specific question about your crop!`;
    }

    res.json({ query, response });
  } catch (err) {
    res.status(500).json({ message: 'Error processing query' });
  }
};

// Weather-based suggestions
exports.weatherSuggestions = async (req, res) => {
  try {
    const { condition, temperature, humidity } = req.query;
    const temp = parseFloat(temperature) || 25;
    const hum = parseFloat(humidity) || 60;
    const cond = (condition || 'sunny').toLowerCase();
    const suggestions = [];

    if (cond.includes('rain') || cond.includes('storm')) {
      suggestions.push('⚠️ Delay pesticide/fertilizer application - rain will wash it away');
      suggestions.push('🌊 Check drainage channels to prevent waterlogging');
      suggestions.push('🏠 Move harvested produce to dry storage immediately');
    } else if (cond.includes('sunny') || cond.includes('hot') || temp > 35) {
      suggestions.push('💧 Increase irrigation frequency - high evaporation today');
      suggestions.push('🌅 Water crops in early morning or evening only');
      suggestions.push('🌿 Apply mulch to retain soil moisture');
    } else if (cond.includes('cloud') || cond.includes('overcast')) {
      suggestions.push('✅ Good time for pesticide/fertilizer application');
      suggestions.push('🌱 Ideal conditions for transplanting seedlings');
      suggestions.push('🔍 Inspect crops for early signs of fungal disease');
    }

    if (hum > 80) {
      suggestions.push('🍄 High humidity alert: Watch for fungal diseases');
      suggestions.push('💨 Ensure good air circulation between plants');
    }
    if (temp < 10) {
      suggestions.push('❄️ Frost risk: Cover sensitive crops with plastic sheets');
      suggestions.push('🌡️ Delay sowing until temperature rises above 15°C');
    }

    if (!suggestions.length) {
      suggestions.push('✅ Weather conditions are favorable for farming');
      suggestions.push('📋 Good time for regular crop inspection and maintenance');
    }

    res.json({ condition: cond, temperature: temp, humidity: hum, suggestions });
  } catch (err) {
    res.status(500).json({ suggestions: [] });
  }
};

// Image quality (mock)
exports.imageQuality = async (req, res) => {
  try {
    const qualities = ['Good', 'Average', 'Poor'];
    const result = qualities[Math.floor(Math.random() * qualities.length)];
    res.json({ quality: result, confidence: Math.floor(60 + Math.random() * 40) + '%' });
  } catch (err) {
    res.status(500).json({ quality: 'Unknown' });
  }
};

// ─────────────────────────────────────────────
// PUBLIC / BUYER AI FEATURES
// ─────────────────────────────────────────────

// Complaint auto-categorization
exports.categorizeComplaint = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Please provide complaint text' });
    const category = classifyComplaintCategory(message);
    const suggestions = [];
    if (message.length < 30) suggestions.push('Add more details about the issue for faster resolution');
    if (!message.match(/\d+/) && !message.toLowerCase().includes('near') && !message.toLowerCase().includes('at ')) {
      suggestions.push('Include location or address for faster resolution');
    }
    if (!message.toLowerCase().includes('since') && !message.toLowerCase().includes('from') && !message.toLowerCase().includes('date')) {
      suggestions.push('Mention when the issue started');
    }
    res.json({ category, suggestions, improvedMessage: suggestions.length > 0 ? `Tip: ${suggestions[0]}` : null });
  } catch (err) {
    res.status(500).json({ message: 'Error categorizing complaint' });
  }
};

// Smart complaint assistant
exports.complaintAssistant = async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ message: 'Please enter your question' });
    const q = query.toLowerCase();
    let response = '';

    if (q.includes('order') || q.includes('track') || q.includes('status')) {
      response = '📦 Order Help:\n• Go to "My Orders" to track your order\n• Orders are updated within 24 hours\n• Contact farmer directly if delayed beyond 3 days\n• Raise a complaint if order not received after 7 days';
    } else if (q.includes('complaint') || q.includes('issue') || q.includes('problem')) {
      response = '📝 Complaint Guide:\n• Go to "My Complaints" to raise an issue\n• Add location and date for faster resolution\n• Municipal authority reviews within 48 hours\n• You will be notified when resolved';
    } else if (q.includes('refund') || q.includes('return') || q.includes('money')) {
      response = '💰 Refund Policy:\n• Raise complaint within 24 hours of delivery\n• Attach photo of damaged product\n• Refund processed within 5-7 business days\n• Contact support if not resolved in 7 days';
    } else if (q.includes('product') || q.includes('quality') || q.includes('fresh')) {
      response = '🌿 Product Quality:\n• All products are directly from farmers\n• Check reviews before buying\n• Report quality issues within 24 hours\n• Rate your purchase to help other buyers';
    } else {
      response = '🤖 I can help you with:\n• Order tracking and status\n• Complaint filing and status\n• Refund and return queries\n• Product quality issues\n\nPlease describe your issue in detail!';
    }

    res.json({ query, response });
  } catch (err) {
    res.status(500).json({ message: 'Error processing query' });
  }
};

// Product recommendations
exports.recommendations = async (req, res) => {
  try {
    const products = await Product.find({ available: true }).sort({ orderCount: -1 }).limit(8);
    res.json(products || []);
  } catch (err) {
    res.status(500).json([]);
  }
};

// Price comparison
exports.priceComparison = async (req, res) => {
  try {
    const { cropName } = req.query;
    const products = await Product.find({ name: { $regex: cropName || '', $options: 'i' }, available: true }).sort({ price: 1 });
    res.json(products || []);
  } catch (err) {
    res.status(500).json([]);
  }
};

// Price fairness check
exports.priceFairness = async (req, res) => {
  try {
    const { productName, price } = req.query;
    if (!productName || !price) return res.status(400).json({ message: 'Product name and price required' });
    const products = await Product.find({ name: { $regex: productName, $options: 'i' }, available: true });
    if (!products.length) return res.json({ verdict: 'unknown', message: 'Not enough data to compare prices for this product.' });
    const avg = products.reduce((s, p) => s + p.price, 0) / products.length;
    const userPrice = parseFloat(price);
    let verdict, message;
    if (userPrice <= avg * 0.9) { verdict = 'good'; message = `✅ Good deal! Average market price is ₹${Math.round(avg)}/kg. You're getting it cheaper.`; }
    else if (userPrice <= avg * 1.15) { verdict = 'fair'; message = `✅ Fair price. Market average is ₹${Math.round(avg)}/kg. This is within normal range.`; }
    else { verdict = 'high'; message = `⚠️ Price seems high. Market average is ₹${Math.round(avg)}/kg. Consider comparing with other sellers.`; }
    res.json({ verdict, message, marketAvg: Math.round(avg), yourPrice: userPrice });
  } catch (err) {
    res.status(500).json({ message: 'Error checking price' });
  }
};

// ─────────────────────────────────────────────
// MUNICIPAL AI FEATURES
// ─────────────────────────────────────────────

// Complaint priority detection
exports.complaintPriority = async (req, res) => {
  try {
    const complaints = await Complaint.find({ status: 'open' }).sort({ createdAt: -1 });
    const prioritized = complaints.map(c => ({
      _id: c._id,
      message: c.message,
      category: c.category,
      userName: c.userName,
      createdAt: c.createdAt,
      priority: getComplaintPriority(c.message)
    }));
    const high = prioritized.filter(c => c.priority === 'High');
    const medium = prioritized.filter(c => c.priority === 'Medium');
    const low = prioritized.filter(c => c.priority === 'Low');
    res.json({ high, medium, low, total: complaints.length });
  } catch (err) {
    res.status(500).json({ high: [], medium: [], low: [], total: 0 });
  }
};

// Complaint summarization
exports.complaintSummary = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 }).limit(50);
    if (!complaints.length) return res.json({ summary: 'No complaints found.', breakdown: {} });
    const breakdown = {};
    complaints.forEach(c => { breakdown[c.category] = (breakdown[c.category] || 0) + 1; });
    const topCategory = Object.entries(breakdown).sort((a, b) => b[1] - a[1])[0];
    const openCount = complaints.filter(c => c.status === 'open').length;
    const resolvedCount = complaints.filter(c => c.status === 'resolved').length;
    const summary = `Total ${complaints.length} complaints analyzed. ${openCount} open, ${resolvedCount} resolved. Most common issue: ${topCategory ? topCategory[0] : 'General'} (${topCategory ? topCategory[1] : 0} complaints). Immediate attention needed for high-priority items.`;
    res.json({ summary, breakdown, openCount, resolvedCount, total: complaints.length });
  } catch (err) {
    res.status(500).json({ summary: 'Error generating summary' });
  }
};

// Duplicate complaint detection
exports.duplicateDetection = async (req, res) => {
  try {
    const complaints = await Complaint.find({ status: 'open' }).sort({ createdAt: -1 });
    const duplicates = [];
    const seen = {};
    complaints.forEach(c => {
      const key = c.category + '_' + c.message.substring(0, 30).toLowerCase().replace(/\s+/g, ' ');
      if (seen[key]) {
        duplicates.push({ original: seen[key], duplicate: c._id, message: c.message, category: c.category });
      } else {
        seen[key] = c._id;
      }
    });
    res.json({ duplicates, total: duplicates.length });
  } catch (err) {
    res.status(500).json({ duplicates: [], total: 0 });
  }
};

// Trend insights
exports.trendInsights = async (req, res) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentComplaints = await Complaint.find({ createdAt: { $gte: sevenDaysAgo } });
    const allComplaints = await Complaint.find();
    const recentBreakdown = {};
    recentComplaints.forEach(c => { recentBreakdown[c.category] = (recentBreakdown[c.category] || 0) + 1; });
    const allBreakdown = {};
    allComplaints.forEach(c => { allBreakdown[c.category] = (allBreakdown[c.category] || 0) + 1; });
    const trends = Object.entries(recentBreakdown).map(([category, count]) => {
      const allCount = allBreakdown[category] || 0;
      const avgPerWeek = allCount / Math.max(1, Math.ceil((Date.now() - new Date(allComplaints[allComplaints.length - 1]?.createdAt || Date.now()).getTime()) / (7 * 24 * 60 * 60 * 1000)));
      const trend = count > avgPerWeek * 1.3 ? 'increasing' : count < avgPerWeek * 0.7 ? 'decreasing' : 'stable';
      return { category, thisWeek: count, trend };
    }).sort((a, b) => b.thisWeek - a.thisWeek);
    res.json({ trends, totalThisWeek: recentComplaints.length, insights: trends.filter(t => t.trend === 'increasing').map(t => `📈 Increase in ${t.category} complaints this week (${t.thisWeek} reports)`) });
  } catch (err) {
    res.status(500).json({ trends: [], insights: [] });
  }
};

// Fraud detection
exports.fraudDetection = async (req, res) => {
  try {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const orders = await Order.find({ createdAt: { $gte: oneHourAgo } });
    if (!orders.length) return res.json({ flagged: [], total: 0, message: 'No recent orders' });
    const counts = {};
    orders.forEach(o => { if (o.buyerId) { const id = o.buyerId.toString(); counts[id] = (counts[id] || 0) + 1; } });
    const flagged = Object.entries(counts).filter(([, count]) => count >= 5).map(([userId, count]) => ({ userId, orderCount: count, flag: 'Suspicious Activity - Multiple rapid orders' }));
    res.json({ flagged, total: flagged.length });
  } catch (err) {
    res.status(500).json({ flagged: [], total: 0, message: 'Error' });
  }
};

// Price monitoring
exports.priceMonitoring = async (req, res) => {
  try {
    const products = await Product.find();
    if (!products.length) return res.json({ flagged: [], total: 0, message: 'No products' });
    const grouped = {};
    products.forEach(p => { if (p.name && p.price) { const key = p.name.toLowerCase(); if (!grouped[key]) grouped[key] = []; grouped[key].push(p); } });
    const flagged = [];
    Object.entries(grouped).forEach(([, items]) => {
      if (items.length < 2) return;
      const avg = items.reduce((a, b) => a + b.price, 0) / items.length;
      items.forEach(item => { if (item.price > avg * 2 || item.price < avg * 0.3) flagged.push({ productId: item._id, name: item.name, price: item.price, avgPrice: Math.round(avg), flag: 'Abnormal Price' }); });
    });
    res.json({ flagged, total: flagged.length });
  } catch (err) {
    res.status(500).json({ flagged: [], total: 0, message: 'Error' });
  }
};
