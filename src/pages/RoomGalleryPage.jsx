import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import galleryManifest from '../data/galleryManifest';
import Icon from '../components/shared/Icon';

const base = './assets/images/rooms/';

const allItems = galleryManifest.map(m => ({
  ...m,
  url: base + encodeURIComponent(m.file),
}));

export default function RoomGalleryPage() {
  const navigate = useNavigate();
  const [lightboxIdx, setLightboxIdx] = useState(null);

  if (allItems.length === 0) {
    return (
      <div className="room-gallery-page">
        <div className="gallery-empty">
          <p>No room images yet.</p>
          <p className="gallery-empty-hint">Place images in <code>assets/images/rooms/</code> to appear here.</p>
        </div>
        <button className="room-gallery-back" onClick={() => navigate('/rooms')}>
          <Icon name="arrow-left" size={18} />
          <span>Back to Rooms</span>
        </button>
      </div>
    );
  }

  return (
    <div className="room-gallery-page">
      <div className="feed-instagram">
        {allItems.map((img, i) => (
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

      <button className="room-gallery-back" onClick={() => navigate('/rooms')}>
        <Icon name="arrow-left" size={18} />
        <span>Back to Rooms</span>
      </button>
    </div>
  );
}
