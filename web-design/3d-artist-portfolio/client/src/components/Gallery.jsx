import { useEffect, useRef, useState } from 'react';
import useApiList from '../hooks/useApiList.js';
import ArtworkViewer from './ArtworkViewer.jsx';

export default function Gallery() {
  const { items: artworks, loading, error, retry } = useApiList('/api/artworks');
  // null – просмотрщик закрыт; число – индекс выбранной работы.
  const [selectedIndex, setSelectedIndex] = useState(null);
  const trackRef = useRef(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    function updateArrows() {
      const image = track.querySelector('.artwork-image');
      if (image) track.parentElement.style.setProperty('--gallery-image-height', `${image.getBoundingClientRect().height}px`);
      setCanScroll({
        left: track.scrollLeft > 1,
        right: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      });
    }
    const observer = new ResizeObserver(updateArrows);
    observer.observe(track);
    track.addEventListener('scroll', updateArrows);
    updateArrows();
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', updateArrows);
    };
  }, [loading, error, artworks.length]);

  function scrollGallery(direction) {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!card) return;
    const step = card.getBoundingClientRect().width + 24;
    track.scrollBy({ left: direction * step });
  }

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
      <div className="gallery-carousel">
        <button className="gallery-arrow" type="button" aria-label="Предыдущие работы"
          aria-controls="gallery-track" disabled={!canScroll.left} onClick={() => scrollGallery(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M16 4 8 12l8 8" />
          </svg>
        </button>
        <div className="gallery-grid" id="gallery-track" ref={trackRef}
          role="region" aria-label="Работы в галерее" tabIndex={0}
          onKeyDown={event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              scrollGallery(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}>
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
        <button className="gallery-arrow" type="button" aria-label="Следующие работы"
          aria-controls="gallery-track" disabled={!canScroll.right} onClick={() => scrollGallery(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m8 4 8 8-8 8" />
          </svg>
        </button>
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
