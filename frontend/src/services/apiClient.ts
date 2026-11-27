/**
 * Centralized API service entry point.
 * Re-exports the configured Axios instance and helpers from `@/lib/api`.
 */
export {
  api,
  getApiErrorMessage,
  getStoredToken,
  resolveMediaUrl,
  setStoredToken,
} from '@/lib/api';
