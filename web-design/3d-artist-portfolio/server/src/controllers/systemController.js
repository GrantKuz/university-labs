export function getHealth(req, res) {
  res.json({ status: 'ok', application: '3d-artist-portfolio' });
}

export function getSetup(req, res) {
  res.render('setup', {
    title: 'Проверка основы проекта',
    message: 'Express работает, страница сформирована шаблонизатором EJS.',
  });
}
