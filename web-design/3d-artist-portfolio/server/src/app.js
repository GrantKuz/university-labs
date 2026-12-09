import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import systemRoutes from './routes/systemRoutes.js';

const app = express();
const clientDirectory = fileURLToPath(new URL('../../dist/client/', import.meta.url));

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', fileURLToPath(new URL('../views/', import.meta.url)));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(systemRoutes);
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

export default app;
