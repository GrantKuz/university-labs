import { Router } from 'express';
import { getLogin, postLogin, getDashboard, postLogout } from '../controllers/adminController.js';
import { loadAdminSession, requireAdmin, checkAdminCsrf } from '../middleware/adminSession.js';

const router = Router();
router.use(loadAdminSession);
router.get('/login', getLogin);
router.post('/login', checkAdminCsrf, postLogin);
router.use(requireAdmin);
router.get('/', getDashboard);
router.post('/logout', checkAdminCsrf, postLogout);

export default router;
