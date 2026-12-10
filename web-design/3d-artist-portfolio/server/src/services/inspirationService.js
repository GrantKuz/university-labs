import { searchMuseumArtworks } from '../clients/museumClient.js';

const cache = new Map();
const cacheLifetime = 5 * 60 * 1000;

export function findInspiration(query) {
  const key = query.toLowerCase();
  const saved = cache.get(key);
  if (saved && saved.expiresAt > Date.now()) return saved.result;

  // Одновременные запросы с одной темой используют один запрос к музею.
  const result = searchMuseumArtworks(query).catch(error => {
    cache.delete(key);
    throw error;
  });
  if (cache.size >= 20) cache.delete(cache.keys().next().value);
  cache.set(key, { result, expiresAt: Date.now() + cacheLifetime });
  return result;
}
