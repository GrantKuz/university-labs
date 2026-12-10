import { readFile, writeFile, rename } from 'node:fs/promises';

const messagesFile = new URL('../../data/messages.json', import.meta.url);
const temporaryFile = new URL('../../data/messages.json.tmp', import.meta.url);
let pendingWrite = Promise.resolve();

export function saveMessage(message) {
  // Записываем обращения по очереди, чтобы одновременные запросы не потеряли данные.
  const write = pendingWrite.then(async () => {
    let messages;
    try {
      messages = JSON.parse(await readFile(messagesFile, 'utf8'));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      messages = [];
    }

    if (!Array.isArray(messages)) throw new Error('Файл обращений должен содержать массив.');
    messages.push(message);
    await writeFile(temporaryFile, JSON.stringify(messages, null, 2) + '\n', 'utf8');
    await rename(temporaryFile, messagesFile);
  });

  pendingWrite = write.catch(() => {});
  return write;
}
