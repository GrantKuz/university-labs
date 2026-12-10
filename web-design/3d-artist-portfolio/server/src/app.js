import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import systemRoutes from './routes/systemRoutes.js';
import contentRoutes from './routes/contentRoutes.js';
import feedbackRoutes from './routes/feedbackRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import inspirationRoutes from './routes/inspirationRoutes.js';

const app = express();
const clientDirectory = fileURLToPath(new URL('../../dist/client/', import.meta.url));

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', fileURLToPath(new URL('../views/', import.meta.url)));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(systemRoutes);
app.use(contentRoutes);
app.use(feedbackRoutes);
app.use(inspirationRoutes);
app.use('/admin', adminRoutes);
app.use('/styles', express.static(fileURLToPath(new URL('../public/styles/', import.meta.url))));
app.use('/images', express.static(fileURLToPath(new URL('../public/images/', import.meta.url))));
app.use(express.static(clientDirectory));

app.get('/', (req, res) => {
  if (!existsSync(clientDirectory + '/index.html')) {
    return res.status(503).type('text').send(
      'Клиент ещё не собран. Выполните npm run build или откройте http://127.0.0.1:5173 в режиме разработки.',
    );
  }
  res.sendFile(clientDirectory + '/index.html');
});

app.use((req, res) => {
  res.status(404).json({ error: 'Страница не найдена' });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  console.error('Ошибка обработки запроса:', error.message);
  res.status(error.status || 500).json({ error: 'Не удалось обработать запрос. Попробуйте позже.' });
});

export default app;
