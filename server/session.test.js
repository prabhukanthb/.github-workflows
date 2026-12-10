import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import {
  memberSessionExpired,
  sessionEndsAt,
  sessionExpired,
  sessionExpiresIn
} from './session.js';

const secret = 'test-session-secret';

test('a member session lasts one hour and an office session lasts seven days', () => {
  assert.equal(sessionExpiresIn('user'), '1h');
  assert.equal(sessionExpiresIn('admin'), '7d');
  assert.equal(sessionExpiresIn('subadmin'), '7d');

  const member = jwt.decode(jwt.sign({ id: 'u1', role: 'user' }, secret, { expiresIn: sessionExpiresIn('user') }));
  const admin = jwt.decode(jwt.sign({ id: 'u-admin', role: 'admin' }, secret, { expiresIn: sessionExpiresIn('admin') }));
  const subadmin = jwt.decode(jwt.sign({ id: 'u-sub', role: 'subadmin' }, secret, { expiresIn: sessionExpiresIn('subadmin') }));
  assert.equal(member.exp - member.iat, 60 * 60);
  assert.equal(admin.exp - admin.iat, 7 * 24 * 60 * 60);
  assert.equal(subadmin.exp - subadmin.iat, 7 * 24 * 60 * 60);
});

test('a member who signed in more than an hour ago is logged out, and office staff are not', () => {
  const now = Date.parse('2026-12-10T12:00:00.000Z');
  const hour = 60 * 60;
  assert.equal(memberSessionExpired({ role: 'user', iat: now / 1000 - hour + 5 }, now), false);
  assert.equal(memberSessionExpired({ role: 'user', iat: now / 1000 - hour }, now), true);
  assert.equal(memberSessionExpired({ role: 'admin', iat: now / 1000 - 3 * hour }, now), false);
  assert.equal(memberSessionExpired({ role: 'subadmin', iat: now / 1000 - 3 * hour }, now), false);

  const stale = { role: 'user', iat: now / 1000 - 2 * hour };
  assert.equal(memberSessionExpired(stale, now), true);
});

function bearer(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `eyJhbGciOiJIUzI1NiJ9.${body}.signature`;
}

test('the browser ends a member session one hour after sign-in', () => {
  const issued = Math.floor(Date.parse('2026-12-10T11:30:00.000Z') / 1000);
  const member = bearer({ id: 'u1', role: 'user', iat: issued, exp: issued + 7 * 24 * 60 * 60 });
  const ends = sessionEndsAt(member, issued * 1000);
  assert.equal(ends, (issued + 60 * 60) * 1000);
  assert.equal(sessionExpired(member, (issued + 60 * 60) * 1000), true);
  assert.equal(sessionExpired(member, (issued + 60 * 60 - 1) * 1000), false);

  const admin = bearer({ id: 'u-admin', role: 'admin', iat: issued, exp: issued + 7 * 24 * 60 * 60 });
  assert.equal(sessionExpired(admin, (issued + 2 * 60 * 60) * 1000), false);
  assert.equal(sessionEndsAt(admin, issued * 1000), (issued + 7 * 24 * 60 * 60) * 1000);
});
