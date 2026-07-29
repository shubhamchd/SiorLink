/**
 * Throttler configuration — all thresholds are read from environment variables.
 * No hardcoded numbers here; defaults are conservative.
 *
 * Env vars (reference names only, never values):
 *   THROTTLE_AUTH_TTL_S      — window seconds for auth routes         (default: 60)
 *   THROTTLE_AUTH_LIMIT      — max requests per window (auth)         (default: 8)
 *   THROTTLE_PUBLIC_TTL_S    — window seconds for public endpoints     (default: 60)
 *   THROTTLE_PUBLIC_LIMIT    — max requests per window (public)        (default: 120)
 *   THROTTLE_USER_TTL_S      — window seconds for authenticated users  (default: 60)
 *   THROTTLE_USER_LIMIT      — max requests per window (user actions)  (default: 60)
 *   THROTTLE_ACCOUNT_WINDOW_S — per-account login attempt window (s)  (default: 900)
 *   THROTTLE_ACCOUNT_LIMIT    — max failed login attempts per account  (default: 10)
 */

function getInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const parsed = parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const throttlerConfig = {
  auth: {
    ttl: getInt('THROTTLE_AUTH_TTL_S', 60) * 1_000,
    limit: getInt('THROTTLE_AUTH_LIMIT', 8),
  },
  public: {
    ttl: getInt('THROTTLE_PUBLIC_TTL_S', 60) * 1_000,
    limit: getInt('THROTTLE_PUBLIC_LIMIT', 120),
  },
  user: {
    ttl: getInt('THROTTLE_USER_TTL_S', 60) * 1_000,
    limit: getInt('THROTTLE_USER_LIMIT', 120),
  },
  /** Per-account failed-login tracking (in-memory, not throttler) */
  account: {
    windowMs: getInt('THROTTLE_ACCOUNT_WINDOW_S', 900) * 1_000,
    maxFailures: getInt('THROTTLE_ACCOUNT_LIMIT', 10),
  },
} as const;
