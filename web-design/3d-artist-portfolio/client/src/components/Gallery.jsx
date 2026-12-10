import artworks from '../data/artworks.js';

export default function Gallery() {
  return (
    <div className="gallery-grid">
      {artworks.map(artwork => (
        <article className="artwork-card" key={artwork.id}>
          <img
            className="artwork-image"
            src={artwork.image}
            alt={artwork.alt}
            width="2560"
            height="2560"
            loading="lazy"
          />
          <p className="artwork-category">{artwork.category}</p>
          <h3>{artwork.title}</h3>
          <p className="artwork-description">{artwork.description}</p>
        </article>
      ))}
    </div>
  );
}
