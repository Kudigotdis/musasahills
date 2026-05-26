import Icon from '../shared/Icon';

export default function FeedPost({ post, isLiked, onLike, onShare, onJoin }) {
  return (
    <article className="feed-post">
      <div className="feed-media">
        <img
          src={post.mediaUrl}
          alt={post.caption}
          className="feed-image"
          loading="lazy"
        />
        <div className="feed-gradient" />
      </div>

      <div className="feed-actions">
        <button
          className={`feed-action-btn ${isLiked ? 'feed-liked' : ''}`}
          onClick={() => onLike(post.id)}
          aria-label={isLiked ? 'Unlike' : 'Like'}
        >
          <Icon name="heart" size={26} fill={isLiked ? '#ef4444' : 'none'} stroke={isLiked ? '#ef4444' : '#fff'} />
          <span className="feed-action-count">{post.likesCount + (isLiked ? 1 : 0)}</span>
        </button>
        <button className="feed-action-btn" onClick={() => onShare(post)} aria-label="Share">
          <Icon name="share-2" size={24} stroke="#fff" />
        </button>
        {post.isJoinable && (
          <button className="feed-action-btn feed-join-btn" onClick={() => onJoin?.(post)} aria-label={post.joinLabel}>
            <Icon name="ticket" size={24} stroke="#fff" />
            <span className="feed-join-label">{post.joinLabel}</span>
          </button>
        )}
      </div>

      <div className="feed-caption">
        <strong>@musasahills</strong>
        <p>{post.caption}</p>
      </div>
    </article>
  );
}
