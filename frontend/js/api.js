const API_BASE = 'http://localhost:5000/api';

// ================= AUTH =================
function getToken() { return localStorage.getItem('fa_token'); }
function getUser() { return JSON.parse(localStorage.getItem('fa_user') || 'null'); }

function setAuth(token, user) {
  localStorage.setItem('fa_token', token);
  localStorage.setItem('fa_user', JSON.stringify(user));
}

function clearAuth() {
  localStorage.removeItem('fa_token');
  localStorage.removeItem('fa_user');
}

// ================= API FETCH (FIXED) =================
async function apiFetch(endpoint, options = {}) {
  try {
    const token = getToken();

    const headers = {
      ...(options.headers || {})
    };

    // ✅ ADD TOKEN
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // ✅ CONTENT TYPE
    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers
    });

    // ✅ HANDLE TEXT SAFELY
    const text = await res.text();
    let data = {};

    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = {};
    }

    // ✅ HANDLE ERROR
    if (!res.ok) {
      throw new Error(data.message || `Error ${res.status}`);
    }

    return data;

  } catch (err) {
    console.error("API ERROR:", err.message);
    throw new Error("Failed to fetch");
  }
}

// ================= API =================
const api = {
  auth: {
    register: (body) => apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
    login: (body) => apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
    me: () => apiFetch('/auth/me')
  },

  products: {
    getAll: (params = {}) => apiFetch('/products?' + new URLSearchParams(params)),
    getOne: (id) => apiFetch(`/products/${id}`),
    getMy: () => apiFetch('/products/my'),
    create: (formData) => apiFetch('/products', { method: 'POST', body: formData }),
    update: (id, formData) => apiFetch(`/products/${id}`, { method: 'PUT', body: formData }),
    delete: (id) => apiFetch(`/products/${id}`, { method: 'DELETE' }),
    addReview: (id, body) => apiFetch(`/products/${id}/review`, { method: 'POST', body: JSON.stringify(body) })
  },

  orders: {
    create: (body) => apiFetch('/orders', { method: 'POST', body: JSON.stringify(body) }),
    getBuyer: () => apiFetch('/orders/buyer'),
    getFarmer: () => apiFetch('/orders/farmer'),
    getAll: () => apiFetch('/orders/all'),
    updateStatus: (id, status) =>
      apiFetch(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) })
  },

  complaints: {
    create: (body) => apiFetch('/complaints', { method: 'POST', body: JSON.stringify(body) }),
    getAll: () => apiFetch('/complaints'),
    getMy: () => apiFetch('/complaints/my'),
    resolve: (id) => apiFetch(`/complaints/${id}/resolve`, { method: 'PUT' })
  },

  schemes: {
    getAll: () => apiFetch('/schemes'),
    create: (body) => apiFetch('/schemes', { method: 'POST', body: JSON.stringify(body) }),
    update: (id, body) => apiFetch(`/schemes/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
    delete: (id) => apiFetch(`/schemes/${id}`, { method: 'DELETE' })
  },

  users: {
    updateProfile: (body) => apiFetch('/users/profile', { method: 'PUT', body: JSON.stringify(body) }),
    getFarmers: () => apiFetch('/users/farmers'),
    getAll: () => apiFetch('/users/all'),
    getEarnings: () => apiFetch('/users/earnings')
  },

  ai: {
    // Farmer
    predictPrice: (cropName) => apiFetch(`/ai/predict-price?cropName=${encodeURIComponent(cropName)}`),
    demand: () => apiFetch('/ai/demand'),
    cropSuggestion: (season, soil, location) => apiFetch(`/ai/crop-suggestion?season=${season}&soil=${soil||''}&location=${location||''}`),
    imageQuality: () => apiFetch('/ai/image-quality'),
    diseaseDetection: (description) => apiFetch('/ai/disease-detection', { method: 'POST', body: JSON.stringify({ description }) }),
    farmingChat: (query) => apiFetch('/ai/farming-chat', { method: 'POST', body: JSON.stringify({ query }) }),
    weatherSuggestions: (condition, temperature, humidity) => apiFetch(`/ai/weather-suggestions?condition=${condition}&temperature=${temperature}&humidity=${humidity}`),

    // Buyer
    categorizeComplaint: (message) => apiFetch('/ai/categorize-complaint', { method: 'POST', body: JSON.stringify({ message }) }),
    complaintAssistant: (query) => apiFetch('/ai/complaint-assistant', { method: 'POST', body: JSON.stringify({ query }) }),
    recommendations: () => apiFetch('/ai/recommendations'),
    priceComparison: (cropName) => apiFetch(`/ai/price-comparison?cropName=${encodeURIComponent(cropName)}`),
    priceFairness: (productName, price) => apiFetch(`/ai/price-fairness?productName=${encodeURIComponent(productName)}&price=${price}`),

    // Municipal
    complaintPriority: () => apiFetch('/ai/complaint-priority'),
    complaintSummary: () => apiFetch('/ai/complaint-summary'),
    duplicateDetection: () => apiFetch('/ai/duplicate-detection'),
    trendInsights: () => apiFetch('/ai/trend-insights'),
    fraudDetection: () => apiFetch('/ai/fraud-detection'),
    priceMonitoring: () => apiFetch('/ai/price-monitoring')
  }
};