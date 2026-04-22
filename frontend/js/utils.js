// Toast notifications
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// Auth guard
function requireAuth(role) {
  const user = getUser();
  const token = getToken();
  if (!user || !token) { window.location.href = '/frontend/login.html'; return false; }
  if (role && user.role !== role) {
    const map = { farmer: 'farmer-dashboard.html', buyer: 'buyer-dashboard.html', municipal: 'municipal-dashboard.html' };
    window.location.href = `/frontend/pages/${map[user.role]}`;
    return false;
  }
  return true;
}

// Logout
function logout() {
  clearAuth();
  window.location.href = '/frontend/index.html';
}

// Format currency
function formatCurrency(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

// Format date
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Relative time
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// Render navbar user info
function renderNavUser() {
  const user = getUser();
  if (!user) return;
  const el = document.getElementById('nav-user-name');
  if (el) el.textContent = user.name;
  const avatar = document.getElementById('sidebar-avatar');
  if (avatar) avatar.textContent = user.name.charAt(0).toUpperCase();
  const sName = document.getElementById('sidebar-name');
  if (sName) sName.textContent = user.name;
  const sRole = document.getElementById('sidebar-role');
  if (sRole) sRole.textContent = user.role;
}

// Sidebar toggle
function initSidebar() {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) sidebar.classList.remove('open');
    });
  }
}

// Active sidebar link
function setActiveSidebarLink() {
  const current = window.location.pathname.split('/').pop();
  document.querySelectorAll('.sidebar-link').forEach(link => {
    if (link.getAttribute('href') && link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
}

// Cart helpers
function getCart() { return JSON.parse(localStorage.getItem('fa_cart') || '[]'); }
function saveCart(cart) { localStorage.setItem('fa_cart', JSON.stringify(cart)); }
function addToCart(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(i => i._id === product._id);
  if (existing) existing.quantity += quantity;
  else cart.push({ ...product, quantity });
  saveCart(cart);
  updateCartBadge();
}
function removeFromCart(productId) {
  const cart = getCart().filter(i => i._id !== productId);
  saveCart(cart);
  updateCartBadge();
}
function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (badge) {
    const count = getCart().length;
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  }
}

// Status badge HTML
function statusBadge(status) {
  return `<span class="badge badge-${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>`;
}

// Product image
function productImg(image, name) {
  if (image) return `<img src="http://localhost:5000${image}" alt="${name}" class="product-card-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
    <div class="product-card-img-placeholder" style="display:none">🌾</div>`;
  return `<div class="product-card-img-placeholder">🌾</div>`;
}

// Stars HTML
function starsHtml(rating) {
  const full = Math.round(rating || 0);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

// Loading
function showLoading() { const el = document.getElementById('loading'); if (el) el.classList.remove('hidden'); }
function hideLoading() { const el = document.getElementById('loading'); if (el) el.classList.add('hidden'); }

// Current season
function getCurrentSeason() {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return 'summer';
  if (month >= 6 && month <= 9) return 'monsoon';
  if (month >= 10 && month <= 11) return 'spring';
  return 'winter';
}
