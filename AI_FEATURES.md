# FarmBandhu AI Features Documentation

This document describes all AI-powered features implemented across the three dashboards: Farmer, Buyer (Public), and Municipal Authority.

---

## 🌾 FARMER DASHBOARD AI FEATURES

### 1. **Crop Disease Detection** 🌿
- **Endpoint**: `POST /api/ai/disease-detection`
- **Description**: Analyzes crop descriptions to detect diseases and suggest treatments
- **Input**: Text description of crop issue (e.g., "leaves turning yellow", "brown spots")
- **Output**: 
  - Disease name
  - Treatment recommendations
  - Healthy/unhealthy status
- **Keywords Detected**: yellow, brown, black, white, spot, wilt, rot, curl, hole, dry
- **Example Treatments**:
  - Nitrogen deficiency → Apply urea fertilizer
  - Leaf blight → Apply copper-based fungicide
  - Powdery mildew → Spray sulfur-based fungicide

### 2. **Smart Farming Chatbot** 💬
- **Endpoint**: `POST /api/ai/farming-chat`
- **Description**: Answers farming questions about fertilizers, irrigation, pests, soil, harvest
- **Topics Covered**:
  - Fertilizer usage and timing (NPK, Urea, DAP)
  - Irrigation scheduling and water management
  - Pest control (neem oil, Bt spray, pheromone traps)
  - Soil health and pH management
  - Harvest timing and best practices
  - Weather-based advice
  - Seed treatment and sowing
- **Example Queries**:
  - "How much fertilizer should I use?"
  - "When should I irrigate my crops?"
  - "How to control pests naturally?"

### 3. **Crop Recommendation** 🌾
- **Endpoint**: `GET /api/ai/crop-suggestion?season=summer&soil=loamy&location=Maharashtra`
- **Description**: Suggests suitable crops based on season, soil type, and location
- **Seasonal Recommendations**:
  - **Summer**: Watermelon, Cucumber, Tomato
  - **Winter**: Wheat, Peas, Spinach
  - **Monsoon**: Rice, Maize, Soybean
  - **Spring**: Potato, Onion, Garlic
- **Output**: Crop name + reason for recommendation

### 4. **Weather-Based Farming Advice** 🌤️
- **Endpoint**: `GET /api/ai/weather-suggestions?condition=rainy&temperature=28&humidity=80`
- **Description**: Provides actionable farming advice based on current weather
- **Conditions Handled**:
  - **Rainy/Storm**: Delay spraying, check drainage, move produce to dry storage
  - **Sunny/Hot**: Increase irrigation, water in morning/evening, apply mulch
  - **Cloudy**: Good time for spraying, transplanting, inspect for fungal disease
  - **High Humidity (>80%)**: Watch for fungal diseases, ensure air circulation
  - **Cold (<10°C)**: Frost protection, delay sowing
- **Output**: List of actionable suggestions

### 5. **Price Prediction** 💰
- **Endpoint**: `GET /api/ai/predict-price?cropName=Tomato`
- **Description**: Predicts market price based on historical data
- **Output**:
  - Suggested price (average)
  - Min and max price range
  - Sample size (number of listings analyzed)
- **Algorithm**: Calculates average price from similar products in database

### 6. **Market Demand Analysis** 📈
- **Endpoint**: `GET /api/ai/demand`
- **Description**: Shows top 10 most demanded crops based on order count
- **Output**: List of crops with order count and category
- **Use Case**: Helps farmers decide what to grow based on market demand

---

## 🧑‍🌾 PUBLIC/BUYER DASHBOARD AI FEATURES

### 1. **Complaint Auto-Categorization** 📝
- **Endpoint**: `POST /api/ai/categorize-complaint`
- **Description**: Automatically categorizes complaints and suggests improvements
- **Categories Detected**:
  - Road, Water, Garbage, Electricity (municipal issues)
  - Pricing, Quality, Delivery, Fraud, Payment (marketplace issues)
  - Other (general)
- **Smart Suggestions**:
  - Add more details if message is too short (<30 chars)
  - Include location if missing
  - Mention when the issue started
- **Output**: Category + improvement suggestions

### 2. **Smart Complaint Assistant** 🤖
- **Endpoint**: `POST /api/ai/complaint-assistant`
- **Description**: Chatbot that helps with orders, complaints, refunds, and product issues
- **Topics Covered**:
  - Order tracking and status
  - Complaint filing process
  - Refund and return policy
  - Product quality issues
- **Example Queries**:
  - "How do I track my order?"
  - "How to get a refund?"
  - "Product quality issue"

### 3. **Product Recommendations** 🌿
- **Endpoint**: `GET /api/ai/recommendations`
- **Description**: Recommends top 8 products based on popularity
- **Algorithm**: Sorts by order count (most ordered products)
- **Output**: List of available products with details

### 4. **Price Comparison** 💰
- **Endpoint**: `GET /api/ai/price-comparison?cropName=Tomato`
- **Description**: Compares prices of same crop from different farmers
- **Output**: List of products sorted by price (lowest first)
- **Use Case**: Helps buyers find best deals

### 5. **Price Fairness Check** 🔍
- **Endpoint**: `GET /api/ai/price-fairness?productName=Tomato&price=50`
- **Description**: Checks if a price is fair compared to market average
- **Verdicts**:
  - **Good**: Price ≤ 90% of market average
  - **Fair**: Price ≤ 115% of market average
  - **High**: Price > 115% of market average
  - **Unknown**: Not enough data
- **Output**: Verdict + message + market average + your price

---

## 🏛️ MUNICIPAL DASHBOARD AI FEATURES

### 1. **Complaint Priority Detection** 🚨
- **Endpoint**: `GET /api/ai/complaint-priority`
- **Description**: Automatically assigns priority to open complaints
- **Priority Levels**:
  - **High**: accident, fire, flood, leakage, burst, emergency, urgent, danger, injury, death, collapse
  - **Medium**: broken, damaged, not working, issue, problem, complaint, delay, missing
  - **Low**: Everything else
- **Output**: Complaints grouped by priority (high, medium, low)
- **Use Case**: Helps authorities focus on urgent issues first

### 2. **Complaint Summarization** 📋
- **Endpoint**: `GET /api/ai/complaint-summary`
- **Description**: Generates summary of recent complaints
- **Output**:
  - Total complaints analyzed
  - Open vs resolved count
  - Category breakdown (count per category)
  - Most common issue
  - Summary text
- **Use Case**: Quick overview for decision makers

### 3. **Duplicate Complaint Detection** 🔁
- **Endpoint**: `GET /api/ai/duplicate-detection`
- **Description**: Identifies potential duplicate complaints
- **Algorithm**: Matches complaints by category + first 30 characters of message
- **Output**: List of duplicate pairs
- **Use Case**: Avoid processing same complaint multiple times

### 4. **Trend Insights** 📈
- **Endpoint**: `GET /api/ai/trend-insights`
- **Description**: Analyzes complaint trends over the past week
- **Trends Detected**:
  - **Increasing**: >30% above average
  - **Decreasing**: <70% of average
  - **Stable**: Within normal range
- **Output**:
  - Complaints this week per category
  - Trend direction (increasing/decreasing/stable)
  - Insights (e.g., "Increase in Water complaints this week")
- **Use Case**: Identify emerging issues early

### 5. **Fraud Detection** 🚨
- **Endpoint**: `GET /api/ai/fraud-detection`
- **Description**: Detects suspicious user activity
- **Algorithm**: Flags users with ≥5 orders in the last hour
- **Output**: List of flagged users with order count
- **Use Case**: Prevent marketplace abuse

### 6. **Price Monitoring** 💰
- **Endpoint**: `GET /api/ai/price-monitoring`
- **Description**: Detects abnormal product pricing
- **Algorithm**: Flags products priced >200% or <30% of category average
- **Output**: List of products with abnormal prices
- **Use Case**: Ensure fair pricing in marketplace

---

## 🎯 IMPLEMENTATION DETAILS

### Backend Structure
```
backend/
├── controllers/
│   └── aiController.js       # All AI logic (19 functions)
├── routes/
│   └── ai.js                 # AI endpoints with auth middleware
└── models/
    ├── Product.js
    ├── Order.js
    └── Complaint.js
```

### Frontend Structure
```
frontend/
├── pages/
│   ├── farmer-ai.html        # 6 AI features with tabs
│   ├── municipal-ai.html     # 6 AI features with tabs
│   ├── buyer-complaints.html # AI chat + auto-categorization
│   └── buyer-browse.html     # Price comparison + fairness
└── js/
    └── api.js                # API client with all AI endpoints
```

### Authentication
- Most endpoints require authentication (`protect` middleware)
- Public endpoints: `recommendations`, `fraudDetection`, `priceMonitoring`
- Role-based access: Farmer, Buyer, Municipal

### Technologies Used
- **Backend**: Node.js, Express, MongoDB
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **AI Approach**: Rule-based algorithms (keyword matching, statistical analysis)
- **No External AI APIs**: All logic is self-contained

---

## 🚀 USAGE EXAMPLES

### Farmer: Check Crop Disease
```javascript
const result = await api.ai.diseaseDetection("My tomato leaves are turning yellow with brown spots");
// Output: { healthy: false, disease: "Leaf Blight / Rust Disease", treatment: "Apply copper-based fungicide..." }
```

### Buyer: Check Price Fairness
```javascript
const result = await api.ai.priceFairness("Tomato", 80);
// Output: { verdict: "high", message: "⚠️ Price seems high. Market average is ₹50/kg...", marketAvg: 50, yourPrice: 80 }
```

### Municipal: Get Priority Complaints
```javascript
const result = await api.ai.complaintPriority();
// Output: { high: [...], medium: [...], low: [...], total: 25 }
```

---

## 📊 BENEFITS

### For Farmers
- Early disease detection saves crops
- Data-driven crop selection increases profit
- Weather-based advice prevents losses
- Market demand insights guide planting decisions

### For Buyers
- Smart complaint filing gets faster resolution
- Price comparison ensures best deals
- AI assistant provides instant help
- Fair pricing protects from overcharging

### For Municipal Authorities
- Priority detection speeds up emergency response
- Trend analysis enables proactive planning
- Duplicate detection reduces workload
- Fraud detection protects marketplace integrity

---

## 🔮 FUTURE ENHANCEMENTS

1. **Image-based disease detection** using computer vision
2. **Voice input support** for farmers (Hindi/Marathi)
3. **Weather API integration** for real-time data
4. **Predictive analytics** for crop yield forecasting
5. **Multi-language support** for chatbots
6. **SMS/WhatsApp notifications** for alerts
7. **Machine learning models** for better predictions
8. **Blockchain integration** for price transparency

---

## 📝 NOTES

- All AI features use **rule-based algorithms** (no ML models required)
- Designed for **low-resource environments** (works offline after initial load)
- **Simple English** responses for farmer accessibility
- **Fast response times** (<100ms for most queries)
- **Scalable architecture** ready for ML integration

---

**Last Updated**: April 22, 2026  
**Version**: 1.0.0  
**Project**: FarmBandhu - Connecting Farmers, Buyers, and Authorities
