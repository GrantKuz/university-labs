import { useState } from 'react';
import useApiList from '../hooks/useApiList.js';
import ArtworkViewer from './ArtworkViewer.jsx';

export default function Gallery() {
  const { items: artworks, loading, error, retry } = useApiList('/api/artworks');
  // null – просмотрщик закрыт; число – индекс выбранной работы.
  const [selectedIndex, setSelectedIndex] = useState(null);

  function changeArtwork(step) {
    setSelectedIndex(current => (current + step + artworks.length) % artworks.length);
  }

  if (loading) return <p className="note" role="status">Загрузка галереи…</p>;
  if (error) return (
    <div role="alert">
      <p>Не удалось загрузить галерею.</p>
      <button className="viewer-button" type="button" onClick={retry}>Попробовать снова</button>
    </div>
  );
  if (artworks.length === 0) return <p className="note">В галерее пока нет работ.</p>;

  return (
    <>
      <p className="note">Нажмите на изображение, чтобы рассмотреть работу.</p>
      <div className="gallery-grid">
        {artworks.map((artwork, index) => (
          <article className="artwork-card" key={artwork.id}>
            <button
              className="artwork-open"
              type="button"
              aria-label={`Открыть работу «${artwork.title}»`}
              aria-haspopup="dialog"
              onClick={() => setSelectedIndex(index)}
            >
              <img
                className="artwork-image"
                src={artwork.image}
                alt={artwork.alt}
                width="2560"
                height="2560"
                loading="lazy"
              />
            </button>
            <p className="artwork-category">{artwork.category}</p>
            <h3>{artwork.title}</h3>
            <p className="artwork-description">{artwork.description}</p>
          </article>
        ))}
      </div>
      {selectedIndex !== null && (
        <ArtworkViewer
          artwork={artworks[selectedIndex]}
          position={selectedIndex + 1}
          total={artworks.length}
          onPrevious={() => changeArtwork(-1)}
          onNext={() => changeArtwork(1)}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </>
  );
}
