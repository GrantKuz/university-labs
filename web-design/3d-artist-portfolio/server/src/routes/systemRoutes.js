import { Router } from 'express';
import { getHealth, getSetup } from '../controllers/systemController.js';

const router = Router();
router.get('/api/health', getHealth);
router.get('/setup', getSetup);

export default router;
