import { readFile, writeFile, rename } from 'node:fs/promises';

let pendingWrite = Promise.resolve();

export function updateContent(kind, change) {
  if (!['artworks', 'news'].includes(kind)) throw new Error('Неизвестный раздел.');
  const file = new URL(`../../data/${kind}.json`, import.meta.url);
  const temporary = new URL(`../../data/${kind}.json.tmp`, import.meta.url);
  const write = pendingWrite.then(async () => {
    const items = await readList(file);
    change(items);
    await writeFile(temporary, JSON.stringify(items, null, 2) + '\n', 'utf8');
    await rename(temporary, file);
  });
  pendingWrite = write.catch(() => {});
  return write;
}

async function readList(fileUrl) {
  // Читаем файл при каждом запросе, чтобы изменения были видны без перезапуска.
  const items = JSON.parse(await readFile(fileUrl, 'utf8'));
  if (!Array.isArray(items)) {
    throw new Error('В файле данных должен быть массив.');
  }
  return items;
}

export function readArtworks() {
  return readList(new URL('../../data/artworks.json', import.meta.url));
}

export function readNews() {
  return readList(new URL('../../data/news.json', import.meta.url));
}
