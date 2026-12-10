import { readFile, writeFile, rename } from 'node:fs/promises';

const messagesFile = new URL('../../data/messages.json', import.meta.url);
const temporaryFile = new URL('../../data/messages.json.tmp', import.meta.url);
let pendingWrite = Promise.resolve();

export async function readMessages() {
  try {
    const messages = JSON.parse(await readFile(messagesFile, 'utf8'));
    if (!Array.isArray(messages)) throw new Error('Файл обращений должен содержать массив.');
    return messages;
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

export function saveMessage(message) {
  // Записываем обращения по очереди, чтобы одновременные запросы не потеряли данные.
  const write = pendingWrite.then(async () => {
    const messages = await readMessages();
    messages.push(message);
    await writeFile(temporaryFile, JSON.stringify(messages, null, 2) + '\n', 'utf8');
    await rename(temporaryFile, messagesFile);
  });

  pendingWrite = write.catch(() => {});
  return write;
}
