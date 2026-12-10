import { useEffect, useRef } from 'react';

export default function ArtworkViewer({ artwork, position, total, onPrevious, onNext, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    // dialog удерживает фокус внутри окна и закрывает доступ к странице под ним.
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, []);

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      onNext();
    }
  }

  return (
    <dialog
      className="artwork-viewer"
      ref={dialogRef}
      aria-labelledby="viewer-title"
      aria-describedby="viewer-description"
      onKeyDown={handleKeyDown}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="viewer-header">
        <h2 id="viewer-title" aria-live="polite">{artwork.title}</h2>
        <button className="viewer-button" type="button" onClick={onClose} autoFocus>
          Закрыть
        </button>
      </div>
      <img className="viewer-image" src={artwork.image} alt={artwork.alt} />
      <p className="viewer-description" id="viewer-description">{artwork.description}</p>
      <div className="viewer-controls">
        <button className="viewer-button" type="button" onClick={onPrevious}>Предыдущая</button>
        <span className="viewer-counter">{position} из {total}</span>
        <button className="viewer-button" type="button" onClick={onNext}>Следующая</button>
      </div>
      <p className="viewer-hint">Стрелки – переключить работу. Escape – закрыть.</p>
    </dialog>
  );
}
