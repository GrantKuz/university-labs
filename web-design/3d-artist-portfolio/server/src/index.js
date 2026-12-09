import app from './app.js';

const server = app.listen(3000, '127.0.0.1', () => {
  console.log('Сервер: http://127.0.0.1:3000');
});

server.on('error', error => {
  console.error('Не удалось запустить сервер:', error.message);
  process.exitCode = 1;
});
