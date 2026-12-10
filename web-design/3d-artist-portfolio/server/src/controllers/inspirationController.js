import { findInspiration } from '../services/inspirationService.js';

export async function getInspiration(req, res) {
  const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (query.length < 2 || query.length > 80) {
    return res.status(400).json({ error: 'Введите тему от 2 до 80 символов.' });
  }
  res.set('Cache-Control', 'no-store');
  try {
    res.json(await findInspiration(query));
  } catch (error) {
    console.error('Ошибка API музея:', error.code || error.message);
    res.status(502).json({ error: 'Музей временно недоступен. Попробуйте позже.' });
  }
}
