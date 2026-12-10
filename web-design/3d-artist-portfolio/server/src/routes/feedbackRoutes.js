import { Router } from 'express';
import { postFeedback } from '../controllers/feedbackController.js';

const router = Router();
router.post('/api/feedback', postFeedback);

export default router;
