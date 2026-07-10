// ============================================================
// API BASE CONFIG — Change in ONE place: d:\meradigitalapp\.env
// Set: VITE_API_URL=http://localhost:5000 (dev)
//      VITE_API_URL=https://api.meradigitalpay.com (production)
// ============================================================

export const API_BASE = import.meta.env.VITE_API_URL || 'https://api.meradigitalpay.com';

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
export const apiFetch = (path: string, options: RequestInit = {}) =>
  fetch(apiUrl(path), {
    ...options,
    headers: { ...authHeaders(), ...(options.headers || {}) },
  });

