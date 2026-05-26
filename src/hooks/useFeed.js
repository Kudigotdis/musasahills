import { useMemo, useState, useCallback } from 'react';
import { mockDb } from '../lib/mockDb';

export function useFeed() {
  const [likes, setLikes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mhl_feed_likes') || '{}'); }
    catch { return {}; }
  });

  const posts = useMemo(() =>
    mockDb.findAll('feed_posts').filter(p => p.isActive).sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    ), []);

  const toggleLike = useCallback((postId) => {
    setLikes(prev => {
      const next = { ...prev };
      if (next[postId]) {
        delete next[postId];
      } else {
        next[postId] = true;
      }
      localStorage.setItem('mhl_feed_likes', JSON.stringify(next));
      return next;
    });
  }, []);

  const isLiked = useCallback((postId) => !!likes[postId], [likes]);

  const shareWhatsApp = useCallback((post) => {
    const text = `Check out Musasa Hills Lodge 🏔\n${post.caption}\nhttps://musasahills.co.zw`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  }, []);

  return { posts, toggleLike, isLiked, shareWhatsApp, likedPosts: likes };
}

export function useFeedPost(postId) {
  return useMemo(() => mockDb.findById('feed_posts', postId), [postId]);
}
