import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import gardenManifest from '../data/gardenManifest';
import weddingsManifest from '../data/weddingsManifest';
import activitiesManifest from '../data/activitiesManifest';
import Icon from '../components/shared/Icon';

const FEED_MAP = {
  garden: { manifest: gardenManifest, base: './assets/images/garden/' },
  weddings: { manifest: weddingsManifest, base: './assets/images/weddings/' },
  activities: { manifest: activitiesManifest, base: './assets/images/activities/' },
};

export default function MediaDetailPage() {
  const { feed, id } = useParams();
  const navigate = useNavigate();

  const { items, currentIdx } = useMemo(() => {
    const cfg = FEED_MAP[feed];
    if (!cfg) return { items: [], currentIdx: -1 };
    const items = cfg.manifest.map(m => ({
      ...m,
      url: cfg.base + encodeURIComponent(m.file),
    }));
    const idx = items.findIndex(m => m.id === id);
    return { items, currentIdx: idx };
  }, [feed, id]);

  function goBack() {
    const feedRoutes = { garden: '/', weddings: '/weddings', activities: '/activities' };
    navigate(feedRoutes[feed] || '/');
  }

  function goPrev() {
    const prev = (currentIdx - 1 + items.length) % items.length;
    navigate(`/media/${feed}/${items[prev].id}`, { replace: true });
  }

  function goNext() {
    const next = (currentIdx + 1) % items.length;
    navigate(`/media/${feed}/${items[next].id}`, { replace: true });
  }

  if (currentIdx === -1 || !items[currentIdx]) {
    return (
      <div className="media-detail-page">
        <button className="media-detail-back" onClick={goBack}>
          <Icon name="arrow-left" size={24} />
        </button>
        <div className="media-detail-empty">Media not found</div>
      </div>
    );
  }

  const item = items[currentIdx];

  return (
    <div className="media-detail-page">
      <button className="media-detail-back" onClick={goBack}>
        <Icon name="arrow-left" size={24} />
      </button>

      <button className="media-detail-nav media-detail-prev" onClick={goPrev}>
        <Icon name="chevron-left" size={32} />
      </button>

      <div className="media-detail-content">
        {item.type === 'video' ? (
          <motion.video
            key={item.id}
            src={item.url}
            className="media-detail-video"
            controls autoPlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        ) : (
          <motion.img
            key={item.id}
            src={item.url}
            alt=""
            className="media-detail-image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
      </div>

      <button className="media-detail-nav media-detail-next" onClick={goNext}>
        <Icon name="chevron-right" size={32} />
      </button>
    </div>
  );
}
