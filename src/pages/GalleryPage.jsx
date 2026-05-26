import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGalleryMedia from '../hooks/useGalleryMedia';
import Icon from '../components/shared/Icon';

export default function GalleryPage() {
  const { items, allItems, loading, hasMore, loadMore } = useGalleryMedia();
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const sentinelRef = useRef(null);

  const onScroll = useCallback(() => {
    if (!sentinelRef.current || !hasMore) return;
    const rect = sentinelRef.current.getBoundingClientRect();
    if (rect.top < window.innerHeight + 200) {
      loadMore();
    }
  }, [hasMore, loadMore]);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  if (loading) {
    return (
      <div className="gallery-page">
        <div className="gallery-empty">Loading gallery…</div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="gallery-page">
        <div className="gallery-empty">
          <p>No gallery images yet.</p>
          <p className="gallery-empty-hint">Place images in <code>assets/images/rooms/</code> to appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-page">
      <div className="feed-instagram">
        {items.map((img, i) => (
          <div key={img.id || i} className="feed-instagram-item" onClick={() => setLightboxIdx(i)}>
            <img
              src={img.url}
              alt={img.caption || ''}
              className="feed-instagram-media"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {hasMore && <div ref={sentinelRef} className="gallery-sentinel" />}

      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            <button className="lightbox-close" onClick={() => setLightboxIdx(null)}>
              <Icon name="x" size={24} />
            </button>
            {allItems.length > 1 && (
              <>
                <button
                  className="lightbox-nav lightbox-prev"
                  onClick={e => { e.stopPropagation(); setLightboxIdx(i => (i - 1 + allItems.length) % allItems.length); }}
                >
                  <Icon name="chevron-left" size={32} />
                </button>
                <button
                  className="lightbox-nav lightbox-next"
                  onClick={e => { e.stopPropagation(); setLightboxIdx(i => (i + 1) % allItems.length); }}
                >
                  <Icon name="chevron-right" size={32} />
                </button>
              </>
            )}
            <motion.img
              key={lightboxIdx}
              src={allItems[lightboxIdx]?.url}
              alt={allItems[lightboxIdx]?.caption || ''}
              className="lightbox-image"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
