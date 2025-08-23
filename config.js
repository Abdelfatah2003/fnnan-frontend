// config.js
const API_URL = 'https://fnnan-server.onrender.com'; // ✅ الخادم الحي
// const API_URL = 'http://localhost:5000'; // ❌ فقط أثناء التطوير المحلي

const API_ENDPOINTS = {
  register: `${API_URL}/api/register`,
  login: `${API_URL}/api/login`,
  users: `${API_URL}/api/users`,
  profile: `${API_URL}/api/profile`
};

export { API_ENDPOINTS };