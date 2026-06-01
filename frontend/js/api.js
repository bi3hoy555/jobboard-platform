const API_URL = 'http://localhost:5005/api';

async function apiRequest(endpoint, method = 'GET', body = null, auth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = localStorage.getItem('token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);
  const res = await fetch(`${API_URL}${endpoint}`, options);
  return res.json();
}

function showAlert(message, type = 'success', containerId = 'alert') {
  const el = document.getElementById(containerId);
  if (el) {
    el.className = `alert alert-${type}`;
    el.textContent = message;
    el.style.display = 'block';
    setTimeout(() => el.style.display = 'none', 4000);
  }
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-EG', { year: 'numeric', month: 'short', day: 'numeric' });
}

function getStatusBadge(status) {
  const badges = {
    pending: 'badge-pending', reviewed: 'badge-reviewed', shortlisted: 'badge-shortlisted',
    rejected: 'badge-rejected', offered: 'badge-shortlisted', active: 'badge-active',
    closed: 'badge-closed', withdrawn: 'badge-rejected', interviewed: 'badge-reviewed',
  };
  return `<span class="badge ${badges[status] || 'badge-pending'}">${status}</span>`;
}
