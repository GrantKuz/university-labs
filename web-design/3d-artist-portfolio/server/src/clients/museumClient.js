import axios from 'axios';

const museum = axios.create({
  baseURL: 'https://openaccess-api.clevelandart.org/api',
  timeout: 8000,
  maxContentLength: 1024 * 1024,
  headers: { 'User-Agent': '3D Artist Portfolio (educational project)' },
});

function allowedUrl(value, hosts) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && hosts.includes(url.hostname);
  } catch {
    return false;
  }
}

const text = value => typeof value === 'string' ? value.replaceAll('\u2014', '–') : '';

export async function searchMuseumArtworks(query) {
  const { data } = await museum.get('/artworks/', {
    params: {
      q: query, has_image: 1, cc0: 1, limit: 3,
      fields: 'id,title,creators,creation_date,images,url,share_license_status',
    },
  });
  if (!Array.isArray(data?.data)) throw new Error('Музей вернул некорректный ответ.');

  return data.data.filter(item => item && Number.isInteger(item.id) &&
    typeof item.title === 'string' && item.share_license_status === 'CC0' &&
    allowedUrl(item.images?.web?.url, ['openaccess-cdn.clevelandart.org']) &&
    allowedUrl(item.url, ['clevelandart.org', 'www.clevelandart.org'])
  ).slice(0, 3).map(item => ({
    id: item.id,
    title: text(item.title),
    artist: Array.isArray(item.creators)
      ? item.creators.map(creator => text(creator?.description)).filter(Boolean).join(', ') || 'Автор не указан'
      : 'Автор не указан',
    date: text(item.creation_date),
    image: item.images.web.url,
    url: item.url,
  }));
}
