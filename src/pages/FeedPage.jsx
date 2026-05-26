import { useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useGardenMedia from '../hooks/useGardenMedia';

export default function FeedPage() {
  const { items, loading, hasMore, loadMore } = useGardenMedia();
  const navigate = useNavigate();
  const sentinelRef = useRef(null);

  const onScroll = useCallback(() => {
    if (!sentinelRef.current || !hasMore) return;
    const rect = sentinelRef.current.getBoundingClientRect();
    if (rect.top < window.innerHeight + 200) loadMore();
  }, [hasMore]);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  if (loading) {
    return <div className="feed-instagram"><div className="feed-instagram-empty">Loading…</div></div>;
  }

  if (items.length === 0) {
    return (
      <div className="feed-instagram">
        <div className="feed-instagram-empty">
          <p>No media yet.</p>
          <p className="gallery-empty-hint">Drop images/videos in <code>assets/images/garden/</code> to appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feed-instagram">
      <header className="feed-header">
        <div className="feed-brand">
          <img src="./assets/logos/Musasa Hills Logo White Badge.png" alt="Musasa Hills" className="feed-logo" />
        </div>
        <div className="feed-header-right" />
      </header>
      {items.map((item, i) => (
        <div key={item.id || i} className="feed-instagram-item" onClick={() => navigate(`/media/garden/${item.id}`)}>
          {item.type === 'video' ? (
            <video src={item.url} muted loop playsInline className="feed-instagram-media" />
          ) : (
            <img src={item.url} alt="" className="feed-instagram-media" loading="lazy" />
          )}
        </div>
      ))}
      {hasMore && <div ref={sentinelRef} className="gallery-sentinel" />}
    </div>
  );
}
