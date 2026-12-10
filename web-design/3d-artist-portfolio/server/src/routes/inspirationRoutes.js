import { Router } from 'express';
import { getInspiration } from '../controllers/inspirationController.js';

const router = Router();
router.get('/api/inspiration', getInspiration);

export default router;
