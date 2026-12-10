import { createFeedback } from '../services/feedbackService.js';

export async function postFeedback(req, res) {
  const result = await createFeedback(req.body);
  if (result.errors) return res.status(400).json({ errors: result.errors });
  res.status(201).json({ message: 'Сообщение отправлено.' });
}
