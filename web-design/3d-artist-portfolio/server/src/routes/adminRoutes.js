import { Router } from 'express';
import multer from 'multer';
import { getList, getEditor, postSave, getDelete, postDelete, getMessages } from '../controllers/adminContentController.js';
import { getLogin, postLogin, getDashboard, postLogout } from '../controllers/adminController.js';
import { loadAdminSession, requireAdmin, checkAdminCsrf } from '../middleware/adminSession.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024, files: 1, fields: 10, fieldSize: 16000, parts: 11 } });
router.use(loadAdminSession);
router.get('/login', getLogin);
router.post('/login', checkAdminCsrf, postLogin);
router.use(requireAdmin);
router.use((req, res, next) => { res.locals.csrfToken = req.adminSession.csrfToken; next(); });
router.get('/', getDashboard);
router.post('/logout', checkAdminCsrf, postLogout);
router.get('/messages', getMessages);
router.param('kind', (req, res, next, kind) => {
  if (!['artworks', 'news'].includes(kind)) return res.status(404).render('admin/error', { message: 'Раздел не найден.' });
  next();
});
router.get('/:kind', getList);
router.get('/:kind/new', getEditor);
router.get('/:kind/:id/edit', getEditor);
router.post('/:kind/new', upload.single('image'), checkAdminCsrf, postSave);
router.post('/:kind/:id/save', upload.single('image'), checkAdminCsrf, postSave);
router.get('/:kind/:id/delete', getDelete);
router.post('/:kind/:id/delete', checkAdminCsrf, postDelete);
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) return res.status(400).render('admin/error', { message: 'Не удалось загрузить файл. Выберите одно изображение до 8 МБ.' });
  if (error.status === 404) return res.status(404).render('admin/error', { message: error.message });
  next(error);
});

export default router;
