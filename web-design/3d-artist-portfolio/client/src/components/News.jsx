import useApiList from '../hooks/useApiList.js';

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric', month: 'long', year: 'numeric',
});

export default function News() {
  const { items: news, loading, error, retry } = useApiList('/api/news');

  if (loading) return <p className="note" role="status">Загрузка новостей…</p>;
  if (error) return (
    <div role="alert">
      <p>Не удалось загрузить новости.</p>
      <button className="viewer-button" type="button" onClick={retry}>Попробовать снова</button>
    </div>
  );
  if (news.length === 0) return <p className="note">Новостей пока нет.</p>;

  return (
    <div className="news-list" role="region" aria-labelledby="news-title" tabIndex={0}>
      {news.map(item => (
        <article className="news-item" key={item.id}>
          <time className="note" dateTime={item.date}>
            {dateFormat.format(new Date(`${item.date}T00:00:00`))}
          </time>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}
