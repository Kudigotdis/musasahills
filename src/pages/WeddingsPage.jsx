import { useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useWeddingsMedia from '../hooks/useWeddingsMedia';

export default function WeddingsPage() {
  const { items, loading, hasMore, loadMore } = useWeddingsMedia();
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
          <p className="gallery-empty-hint">Drop images/videos in <code>assets/images/weddings/</code> to appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feed-instagram">
      {items.map((item, i) => (
        <div key={item.id || i} className="feed-instagram-item" onClick={() => navigate(`/media/weddings/${item.id}`)}>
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
