import { useState } from 'react';
import useApiList from '../hooks/useApiList.js';

export default function Inspiration() {
  const [query, setQuery] = useState('armor');
  const [search, setSearch] = useState('armor');
  const { items, loading, error, retry } = useApiList(`/api/inspiration?q=${encodeURIComponent(search)}`);

  function handleSearch(event) {
    event.preventDefault();
    const value = query.trim();
    if (value.length < 2) return;
    if (value === search) retry();
    else setSearch(value);
  }

  return (
    <>
      <p>Предметы из коллекции Кливлендского музея искусств могут подсказать идеи для формы, орнаментов и материалов.</p>
      <form className="inspiration-search" onSubmit={handleSearch}>
        <div className="form-field">
          <label htmlFor="inspiration-query">Тема поиска</label>
          <input id="inspiration-query" name="q" type="search" value={query}
            onChange={event => setQuery(event.target.value)} required minLength={2} maxLength={80}
            aria-describedby="inspiration-hint" />
        </div>
        <button className="button" type="submit" disabled={query.trim().length < 2}>Найти</button>
      </form>
      <p className="note" id="inspiration-hint">Каталог на английском. Например: armor, vase, sculpture.</p>
      {loading ? <p className="note" role="status">Загрузка произведений…</p> : error ? (
        <div role="alert">
          <p>Не удалось получить произведения из музея. Попробуйте позже.</p>
          <button className="viewer-button" type="button" onClick={retry}>Повторить загрузку</button>
        </div>
      ) : items.length === 0 ? <p role="status">Ничего не найдено. Попробуйте другую тему.</p> : (
        <div className="inspiration-grid">
          {items.map(item => (
            <article className="inspiration-card" key={item.id}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <h3>{item.title}</h3>
              <p>{item.artist}</p>
              {item.date && <p className="note">{item.date}</p>}
              <a href={item.url} target="_blank" rel="noopener noreferrer">Подробнее в музее</a>
            </article>
          ))}
        </div>
      )}
      <p className="note inspiration-source">
        Источник: <a href="https://www.clevelandart.org/open-access" target="_blank" rel="noopener noreferrer">Cleveland Museum of Art</a>. Изображения с отметкой CC0.
      </p>
    </>
  );
}
