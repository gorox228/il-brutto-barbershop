import { useEffect } from 'react';

export function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (event.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !current) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={onClose}
    >
      <div className="lightbox__frame" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__topbar">
          <span className="lightbox__counter">
            {activeIndex + 1} / {items.length} — {current.caption}
          </span>
          <button
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Закрыть просмотр"
          >
            Закрыть ×
          </button>
        </div>

        <div className="lightbox__stage">
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Предыдущее фото"
          >
            ←
          </button>

          <figure className="lightbox__figure">
            <img src={current.src} alt={current.alt} className="lightbox__img" />
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Следующее фото"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
