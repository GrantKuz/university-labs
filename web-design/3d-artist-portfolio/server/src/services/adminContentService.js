import { randomUUID } from 'node:crypto';
import { mkdir, writeFile, unlink } from 'node:fs/promises';
import { updateContent } from '../repositories/contentRepository.js';

export function contentError(message, status = 400) {
  return Object.assign(new Error(message), { status });
}

function field(body, name, maximum) {
  const value = typeof body?.[name] === 'string' ? body[name].trim() : '';
  const labels = { title: 'Название', category: 'Категория', description: 'Описание', date: 'Дата', text: 'Текст новости' };
  if (!value || value.length > maximum) throw contentError(`Заполните поле «${labels[name]}» (до ${maximum} символов).`);
  return value;
}

function imageExtension(buffer) {
  if (buffer.length >= 24 && buffer.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'png';
  if (buffer.length >= 4 && buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) return 'jpg';
  if (buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  throw contentError('Выберите изображение PNG, JPEG или WebP.');
}

export async function saveContent(kind, id, body, file) {
  const item = { id: id || randomUUID(), title: field(body, 'title', 120) };
  if (kind === 'artworks') {
    item.category = field(body, 'category', 60);
    item.description = field(body, 'description', 2000);
    item.alt = typeof body.alt === 'string' && body.alt.trim() ? body.alt.trim().slice(0, 200) : item.title;
    if (!id && !file) throw contentError('Добавьте изображение работы.');
  } else {
    if (file) throw contentError('Для новости изображение не требуется.');
    item.date = field(body, 'date', 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.date) || !Number.isFinite(Date.parse(item.date)) ||
        new Date(item.date).toISOString().slice(0, 10) !== item.date) throw contentError('Укажите корректную дату.');
    item.text = field(body, 'text', 4000);
  }

  let uploadedFile;
  if (file) {
    const extension = imageExtension(file.buffer);
    const filename = `${randomUUID()}.${extension}`;
    const directory = new URL('../../public/images/uploads/', import.meta.url);
    await mkdir(directory, { recursive: true });
    uploadedFile = new URL(filename, directory);
    await writeFile(uploadedFile, file.buffer, { flag: 'wx' });
    item.image = `/images/uploads/${filename}`;
  }
  try {
    await updateContent(kind, items => {
      if (!id) return items.push(item);
      const index = items.findIndex(existing => existing.id === id);
      if (index === -1) throw contentError('Запись не найдена.', 404);
      items[index] = { ...items[index], ...item };
    });
  } catch (error) {
    if (uploadedFile) await unlink(uploadedFile);
    throw error;
  }
}

export function deleteContent(kind, id) {
  return updateContent(kind, items => {
    const index = items.findIndex(item => item.id === id);
    if (index === -1) throw contentError('Запись не найдена.', 404);
    items.splice(index, 1);
  });
}
