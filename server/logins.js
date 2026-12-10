import { properName } from './names.js';

export const LOGIN_KEEP_DAYS = 30;
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export function istDayKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  const ist = new Date(date.getTime() + IST_OFFSET_MS);
  const month = String(ist.getUTCMonth() + 1).padStart(2, '0');
  const day = String(ist.getUTCDate()).padStart(2, '0');
  return `${ist.getUTCFullYear()}-${month}-${day}`;
}

export function startOfIstDay(value) {
  const key = istDayKey(value);
  const [year, month, day] = key.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day) - IST_OFFSET_MS);
}

export function loginCutoff(now = new Date()) {
  return new Date(startOfIstDay(now).getTime() - (LOGIN_KEEP_DAYS - 1) * DAY_MS);
}

export function pruneLogins(logins, now = new Date()) {
  const cutoff = loginCutoff(now).getTime();
  return (logins || []).filter((item) => {
    const at = Date.parse(item?.at || '');
    return Number.isFinite(at) && at >= cutoff;
  });
}

export function withPrunedLogins(state, now = new Date()) {
  const logins = pruneLogins(state?.logins, now);
  const current = state?.logins || [];
  if (logins.length === current.length) return state;
  return { ...state, logins };
}

export function recordLogin(state, event, now = new Date()) {
  return {
    ...state,
    logins: pruneLogins([...(state?.logins || []), event], now)
  };
}

export function recentDayKeys(now = new Date()) {
  const start = startOfIstDay(now);
  return Array.from({ length: LOGIN_KEEP_DAYS }, (_, index) => istDayKey(new Date(start.getTime() - index * DAY_MS)));
}

export function personName(user) {
  if (!user) return 'Removed account';
  return [properName(user.firstName), properName(user.surname || user.lastName)].filter(Boolean).join(' ') || 'Member';
}

function genderLabel(gender) {
  if (gender === 'female') return 'Female';
  if (gender === 'male') return 'Male';
  return '';
}

function assignedProfile(state, userId) {
  const active = (state?.profiles || []).find((item) => item.userId === userId);
  if (active) return active.profileId ? active : null;
  return (state?.deletedProfiles || []).find((item) => item.userId === userId && item.profileId) || null;
}

export function loginReport(state, day, users = [], now = new Date()) {
  const logins = pruneLogins(state?.logins, now);
  const wanted = recentDayKeys(now).includes(day) ? day : istDayKey(now);
  const days = recentDayKeys(now).map((key) => ({
    day: key,
    count: new Set(logins.filter((item) => istDayKey(item.at) === key).map((item) => item.userId)).size
  }));
  const rows = logins
    .filter((item) => istDayKey(item.at) === wanted)
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
    .map((item) => {
      const user = users.find((person) => person.id === item.userId);
      const profile = assignedProfile(state, item.userId);
      const role = user?.role === 'admin' || user?.role === 'subadmin' ? 'Office' : 'Member';
      return {
        id: item.id,
        at: item.at,
        name: personName(user),
        profileId: profile?.profileId || '',
        gender: profile?.profileId ? (genderLabel(profile.gender) || '—') : '',
        role: user ? role : 'Member',
        ip: item.ip || '',
        place: item.place || 'Not available'
      };
    });
  return {
    day: wanted,
    count: new Set(logins.filter((item) => istDayKey(item.at) === wanted).map((item) => item.userId)).size,
    days,
    logins: rows.filter((item) => item.profileId),
    pending: rows.filter((item) => !item.profileId)
  };
}

function firstAddress(value) {
  return String(value || '').split(',')[0].trim().replace(/^::ffff:/, '');
}

export function clientIp(req) {
  const real = firstAddress(req?.headers?.['x-real-ip']);
  if (real && !isLocalIp(real)) return real;
  const raw = firstAddress(req?.ip || req?.socket?.remoteAddress || '');
  return raw || 'unknown';
}

export function isLocalIp(ip) {
  const text = String(ip || '').toLowerCase();
  if (text === 'unknown' || text === '::1' || text === '0.0.0.0') return true;
  if (text.startsWith('127.') || text.startsWith('10.') || text.startsWith('192.168.')) return true;
  if (text.startsWith('fe80:') || text.startsWith('fc') || text.startsWith('fd')) return true;
  const parts = text.split('.').map(Number);
  if (parts.length === 4 && parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  return false;
}

function placeParts(...values) {
  return values
    .map((value) => String(value || '').trim())
    .filter(Boolean)
    .filter((part, index, all) => index === 0 || part.toLowerCase() !== all[index - 1].toLowerCase());
}

export function formatPlace(city, region, country) {
  return placeParts(city, region, country).join(', ');
}

function countryOf(place) {
  const parts = String(place || '').split(',').map((part) => part.trim()).filter(Boolean);
  return (parts.at(-1) || '').toLowerCase();
}

export function choosePlace(candidates) {
  const places = candidates.filter(Boolean);
  if (!places.length) return 'Not available';
  const india = places.find((place) => countryOf(place) === 'india' && place.includes(','));
  if (india && places.some((place) => countryOf(place) !== 'india')) return india;
  return places[0];
}

export function placeNeedsRefresh(place) {
  const text = String(place || '').trim();
  if (!text || text === 'Not available') return true;
  const parts = text.split(',').map((part) => part.trim().toLowerCase()).filter(Boolean);
  return parts.length > 1 && parts.every((part) => part === parts[0]);
}

async function readPlace(response, pick) {
  if (!response?.ok) return null;
  const data = await response.json();
  return pick(data) || null;
}

const PLACE_LOOKUP_MS = 2500;

export async function placeForIp(ip, fetchImpl = fetch) {
  if (isLocalIp(ip)) return 'This network';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PLACE_LOOKUP_MS);
  const encoded = encodeURIComponent(ip);
  const signal = controller.signal;
  try {
    const results = await Promise.all([
      fetchImpl(`https://ipwho.is/${encoded}`, { signal }).then((response) => readPlace(response, (data) => (
        data?.success ? formatPlace(data.city, data.region, data.country) : null
      ))).catch(() => null),
      fetchImpl(`http://ip-api.com/json/${encoded}?fields=status,country,regionName,city`, { signal }).then((response) => readPlace(response, (data) => (
        data?.status === 'success' ? formatPlace(data.city, data.regionName, data.country) : null
      ))).catch(() => null),
      fetchImpl(`https://get.geojs.io/v1/ip/geo/${encoded}.json`, { signal }).then((response) => readPlace(response, (data) => (
        data?.country || data?.city ? formatPlace(data.city, data.region, data.country) : null
      ))).catch(() => null)
    ]);
    return choosePlace(results);
  } finally {
    clearTimeout(timer);
  }
}

export async function placesForLogins(state, lookup = placeForIp) {
  const ips = [...new Set((state?.logins || [])
    .filter((item) => placeNeedsRefresh(item.place) && !isLocalIp(item.ip))
    .map((item) => item.ip))];
  const found = new Map();
  await Promise.all(ips.map(async (ip) => {
    const place = await lookup(ip);
    if (place && place !== 'Not available') found.set(ip, place);
  }));
  return found;
}

export function applyPlaceFixes(state, fixes) {
  if (!fixes?.size) return state;
  let changed = false;
  const logins = (state?.logins || []).map((item) => {
    if (!placeNeedsRefresh(item.place)) return item;
    const place = fixes.get(item.ip);
    if (!place || place === item.place) return item;
    changed = true;
    return { ...item, place };
  });
  return changed ? { ...state, logins } : state;
}
