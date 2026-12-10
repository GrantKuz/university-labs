import { readArtworks, readNews } from '../repositories/contentRepository.js';
import { readMessages } from '../repositories/feedbackRepository.js';
import { saveContent, deleteContent, contentError } from '../services/adminContentService.js';

const titles = { artworks: 'Работы', news: 'Новости' };
const readItems = kind => kind === 'artworks' ? readArtworks() : readNews();

export async function getList(req, res) {
  res.render('admin/list', { title: titles[req.params.kind], kind: req.params.kind, items: await readItems(req.params.kind) });
}

export async function getEditor(req, res) {
  const { kind, id } = req.params;
  const item = id ? (await readItems(kind)).find(item => item.id === id) : {};
  if (!item) throw contentError('Запись не найдена.', 404);
  res.render('admin/editor', { title: id ? 'Редактировать запись' : 'Добавить запись', kind, item, error: '' });
}

export async function postSave(req, res) {
  const { kind, id } = req.params;
  try {
    await saveContent(kind, id, req.body, req.file);
    res.redirect(303, `/admin/${kind}`);
  } catch (error) {
    if (error.status !== 400) throw error;
    res.status(400).render('admin/editor', {
      title: 'Проверьте запись', kind, item: { ...req.body, id }, error: error.message,
    });
  }
}

export async function getDelete(req, res) {
  const { kind, id } = req.params;
  const item = (await readItems(kind)).find(item => item.id === id);
  if (!item) throw contentError('Запись не найдена.', 404);
  res.render('admin/delete', { title: 'Удалить запись', kind, item });
}

export async function postDelete(req, res) {
  await deleteContent(req.params.kind, req.params.id);
  res.redirect(303, `/admin/${req.params.kind}`);
}

export async function getMessages(req, res) {
  const messages = await readMessages();
  messages.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.render('admin/messages', { title: 'Обращения', messages });
}
