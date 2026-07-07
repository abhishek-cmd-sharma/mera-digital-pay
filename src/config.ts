// ─── API Configuration ───────────────────────────────────────────────────────
// This file is committed to git. Production URL is hardcoded here as fallback.
// For local dev, create a .env file with VITE_API_URL=http://localhost:5000
// .env is gitignored so it won't be pushed to GitHub.

const API_BASE =
  (import.meta.env.VITE_API_URL as string) ||
  'https://api.meradigitalpay.com';

export default API_BASE;
