import { useState } from 'react';
import artworks from '../data/artworks.js';
import ArtworkViewer from './ArtworkViewer.jsx';

export default function Gallery() {
  // null — просмотрщик закрыт; число — индекс выбранной работы.
  const [selectedIndex, setSelectedIndex] = useState(null);

  function changeArtwork(step) {
    setSelectedIndex(current => (current + step + artworks.length) % artworks.length);
  }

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
