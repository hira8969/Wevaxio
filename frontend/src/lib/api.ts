import axios from 'axios';

const DEFAULT_PROD_API = 'https://wevaxio.onrender.com';
const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim();
const isLocalHost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const isEnvLocalUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawApiUrl);

const API_BASE = (
  !isLocalHost && (!rawApiUrl || isEnvLocalUrl) ? DEFAULT_PROD_API : rawApiUrl
).replace(/\/+$/, '');
const TOKEN_STORAGE_KEY = 'wevaxio_admin_jwt';

export const api = axios.create({
  baseURL: `${API_BASE}/api`,
  timeout: 45000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export function resolveMediaUrl(url?: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads/') && API_BASE) {
    return `${API_BASE}${url}`;
  }
  return url;
}

export function getApiErrorMessage(err: unknown, fallback = 'Something went wrong'): string {
  if (axios.isAxiosError(err)) {
    const payload = err.response?.data as
      | { error?: { message?: string; details?: Array<{ field?: string; message?: string }> } }
      | undefined;
    if (payload?.error?.details && payload.error.details.length > 0) {
      return payload.error.details
        .map((d) => (d.field ? `${d.field}: ${d.message}` : d.message))
        .join(' · ');
    }
    if (payload?.error?.message) return payload.error.message;
    if (err.message) return err.message;
  }
  if (err instanceof Error) return err.message;
  return fallback;
}

