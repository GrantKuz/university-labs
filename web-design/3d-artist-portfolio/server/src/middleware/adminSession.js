import { randomBytes, timingSafeEqual } from 'node:crypto';
import { secureCookies } from '../config.js';

const sessions = new Map();
const cookieName = 'portfolio_session';
const sessionLifetime = 60 * 60 * 1000;
const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: secureCookies, path: '/admin' };

export function loadAdminSession(req, res, next) {
  res.set('Cache-Control', 'no-store');
  for (const [id, session] of sessions) {
    if (session.expiresAt <= Date.now()) sessions.delete(id);
  }
  const cookie = (req.headers.cookie || '').split(';').map(value => value.trim())
    .find(value => value.startsWith(cookieName + '='));
  const id = cookie?.slice(cookieName.length + 1);
  req.adminSessionId = /^[a-f0-9]{64}$/.test(id || '') ? id : undefined;
  req.adminSession = sessions.get(req.adminSessionId);
  next();
}

export function createAdminSession(req, res, isAdmin = false) {
  // При входе выдаём новый идентификатор и удаляем старую сессию.
  sessions.delete(req.adminSessionId);
  if (sessions.size >= 1000) sessions.delete(sessions.keys().next().value);
  const id = randomBytes(32).toString('hex');
  const session = {
    isAdmin,
    csrfToken: randomBytes(32).toString('hex'),
    expiresAt: Date.now() + sessionLifetime,
  };
  sessions.set(id, session);
  req.adminSessionId = id;
  req.adminSession = session;
  res.cookie(cookieName, id, { ...cookieOptions, maxAge: sessionLifetime });
}

export function destroyAdminSession(req, res) {
  sessions.delete(req.adminSessionId);
  res.clearCookie(cookieName, cookieOptions);
}

export function requireAdmin(req, res, next) {
  if (!req.adminSession?.isAdmin) return res.redirect('/admin/login');
  next();
}

export function checkAdminCsrf(req, res, next) {
  const actual = req.body?._csrf;
  const expected = req.adminSession?.csrfToken;
  if (typeof actual !== 'string' || !/^[a-f0-9]{64}$/.test(actual) || !expected ||
      !timingSafeEqual(Buffer.from(actual), Buffer.from(expected))) {
    return res.status(403).render('admin/error', {
      message: 'Сессия формы устарела. Откройте страницу заново и повторите действие.',
    });
  }
  next();
}
