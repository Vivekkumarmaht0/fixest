/**
 * Base URL for the API (no trailing slash). Empty = same origin (use Vite proxy in dev).
 */
export function getApiBase() {
  return String(import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
}

/** @param {string} path e.g. `/api/v1/health` */
export function apiUrl(path) {
  const p = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBase();
  return base ? `${base}${p}` : p;
}
