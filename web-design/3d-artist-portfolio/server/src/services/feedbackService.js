import { randomUUID } from 'node:crypto';
import { saveMessage } from '../repositories/feedbackRepository.js';

export async function createFeedback(input) {
  const name = typeof input?.name === 'string' ? input.name.trim() : '';
  const email = typeof input?.email === 'string' ? input.email.trim() : '';
  const message = typeof input?.message === 'string' ? input.message.trim() : '';
  const errors = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Введите имя от 2 до 100 символов.';
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Введите корректный email.';
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Введите сообщение от 10 до 2000 символов.';
  }
  if (Object.keys(errors).length > 0) return { errors };

  await saveMessage({ id: randomUUID(), name, email, message, createdAt: new Date().toISOString() });
  return { ok: true };
}
