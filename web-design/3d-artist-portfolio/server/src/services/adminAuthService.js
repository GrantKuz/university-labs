import { timingSafeEqual } from 'node:crypto';
import { adminPassword } from '../config.js';

const failedLogins = new Map();
const attemptWindow = 15 * 60 * 1000;

export function verifyPassword(password) {
  if (!adminPassword || typeof password !== 'string' || password.length > 200) return false;
  const actual = Buffer.from(password);
  const expected = Buffer.from(adminPassword);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function isLoginBlocked(ip) {
  for (const [key, attempt] of failedLogins) {
    if (attempt.expiresAt <= Date.now()) failedLogins.delete(key);
  }
  return (failedLogins.get(ip)?.count || 0) >= 10;
}

export function recordFailedLogin(ip) {
  if (!failedLogins.has(ip)) {
    if (failedLogins.size >= 1000) failedLogins.delete(failedLogins.keys().next().value);
    failedLogins.set(ip, { count: 0, expiresAt: Date.now() + attemptWindow });
  }
  failedLogins.get(ip).count += 1;
}

export function clearFailedLogins(ip) {
  failedLogins.delete(ip);
}
