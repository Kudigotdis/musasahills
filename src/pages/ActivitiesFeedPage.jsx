import { useNavigate } from 'react-router-dom';
import useActivitiesMedia from '../hooks/useActivitiesMedia';

export default function ActivitiesFeedPage() {
  const { items, loading } = useActivitiesMedia();
  const navigate = useNavigate();

  if (loading) {
    return <div className="feed-instagram"><div className="feed-instagram-empty">Loading…</div></div>;
  }

  if (items.length === 0) {
    return (
      <div className="feed-instagram">
        <div className="feed-instagram-empty">
          <p>No media yet.</p>
          <p className="gallery-empty-hint">Drop media in <code>assets/images/activities/</code> to appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feed-instagram">
      {items.map((item, i) => (
        <div key={item.id || i} className="feed-instagram-item" onClick={() => navigate(`/media/activities/${item.id}`)}>
          {item.type === 'video' ? (
            <video src={item.url} muted loop playsInline className="feed-instagram-media" />
          ) : (
            <img src={item.url} alt="" className="feed-instagram-media" loading="lazy" />
          )}
        </div>
      ))}
    </div>
  );
}
