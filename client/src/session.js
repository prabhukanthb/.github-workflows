export const MEMBER_SESSION_SECONDS = 60 * 60;

export function isOfficeRole(role) {
  return role === 'admin' || role === 'subadmin';
}

export function sessionExpiresIn(role) {
  return isOfficeRole(role) ? '7d' : '1h';
}

export function memberSessionExpired(payload, now = Date.now()) {
  if (!payload || isOfficeRole(payload.role)) return false;
  const issued = Number(payload.iat);
  if (!Number.isFinite(issued)) return true;
  return now >= (issued + MEMBER_SESSION_SECONDS) * 1000;
}

export function tokenPayload(token) {
  const segment = String(token || '').split('.')[1] || '';
  if (!segment) return null;
  try {
    const padded = segment.replace(/-/g, '+').replace(/_/g, '/');
    const normalized = padded.padEnd(padded.length + ((4 - (padded.length % 4)) % 4), '=');
    const json = atob(normalized);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function sessionEndsAt(token, now = Date.now()) {
  const payload = tokenPayload(token);
  if (!payload) return now;
  const exp = Number(payload.exp);
  if (!Number.isFinite(exp)) return now;
  if (isOfficeRole(payload.role)) return exp * 1000;
  const issued = Number(payload.iat);
  if (!Number.isFinite(issued)) return now;
  return Math.min(exp * 1000, (issued + MEMBER_SESSION_SECONDS) * 1000);
}

export function sessionExpired(token, now = Date.now()) {
  return sessionEndsAt(token, now) <= now;
}
