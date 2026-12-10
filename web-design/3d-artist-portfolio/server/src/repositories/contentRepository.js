import { readFile } from 'node:fs/promises';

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
