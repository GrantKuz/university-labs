import { Router } from 'express';
import { getArtworks, getNews } from '../controllers/contentController.js';

const router = Router();
router.get('/api/artworks', getArtworks);
router.get('/api/news', getNews);

export default router;
