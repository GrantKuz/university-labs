import { readArtworks, readNews } from '../repositories/contentRepository.js';

export async function getArtworks(req, res) {
  const artworks = await readArtworks();
  res.set('Cache-Control', 'no-store').json(artworks);
}

export async function getNews(req, res) {
  const news = await readNews();
  news.sort((first, second) => second.date.localeCompare(first.date));
  res.set('Cache-Control', 'no-store').json(news);
}
