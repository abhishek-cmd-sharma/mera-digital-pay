// ============================================================
// API BASE CONFIG — Change in ONE place: d:\meradigitalapp\.env
// Set: VITE_API_URL=http://localhost:5000 (dev)
//      VITE_API_URL=https://api.meradigitalpay.com (production)
// ============================================================

const USE_PRODUCTION = false;
export const API_BASE = USE_PRODUCTION 
  ? 'https://api.meradigitalpay.com'
  : 'http://localhost:5000';

/** Build full URL: apiUrl('/api/v1/auth/login') */
export const apiUrl = (path: string) => `${API_BASE}${path}`;

/** Auth headers with Bearer token from localStorage */
export const authHeaders = (): Record<string, string> => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

/** Authenticated fetch wrapper */
export const apiFetch = async (path: string, options: RequestInit = {}) => {
  const res = await fetch(apiUrl(path), {
    ...options,
    headers: { ...authHeaders(), ...(options.headers || {}) },
  });
  if (res.status === 401) {
    localStorage.removeItem('token');
    if (window.location.pathname !== '/admin/login' && window.location.pathname !== '/login') {
      window.location.href = '/admin/login';
    }
  }
  return res;
};

