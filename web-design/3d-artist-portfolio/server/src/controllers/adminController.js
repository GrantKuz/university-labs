import { adminPassword } from '../config.js';
import { verifyPassword, isLoginBlocked, recordFailedLogin, clearFailedLogins } from '../services/adminAuthService.js';
import { createAdminSession, destroyAdminSession } from '../middleware/adminSession.js';

function renderLogin(req, res, error = '', status = 200) {
  res.status(status).render('admin/login', { error, csrfToken: req.adminSession.csrfToken });
}

export function getLogin(req, res) {
  if (req.adminSession?.isAdmin) return res.redirect('/admin');
  if (!adminPassword) {
    return res.status(503).render('admin/error', { message: 'Вход администратора пока не настроен.' });
  }
  if (!req.adminSession) createAdminSession(req, res);
  renderLogin(req, res);
}

export function postLogin(req, res) {
  if (isLoginBlocked(req.ip)) {
    return renderLogin(req, res, 'Слишком много попыток. Повторите вход через 15 минут.', 429);
  }
  if (!verifyPassword(req.body?.password)) {
    recordFailedLogin(req.ip);
    return renderLogin(req, res, 'Неверный пароль.', 401);
  }
  clearFailedLogins(req.ip);
  createAdminSession(req, res, true);
  res.redirect(303, '/admin');
}

export function getDashboard(req, res) {
  res.render('admin/dashboard', { csrfToken: req.adminSession.csrfToken });
}

export function postLogout(req, res) {
  destroyAdminSession(req, res);
  res.redirect(303, '/admin/login');
}
