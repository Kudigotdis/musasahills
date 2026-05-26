import { useState } from 'react';
import weddingsManifest from '../data/weddingsManifest';

const BATCH_SIZE = 15;
const base = './assets/images/weddings/';

const allItems = weddingsManifest.map(m => ({
  ...m,
  url: base + encodeURIComponent(m.file)
}));

export default function useWeddingsMedia() {
  const [displayCount, setDisplayCount] = useState(BATCH_SIZE);

  const visible = allItems.slice(0, displayCount);
  const hasMore = displayCount < allItems.length;

  function loadMore() {
    setDisplayCount(prev => Math.min(prev + BATCH_SIZE, allItems.length));
  }

  return { items: visible, allItems, loading: false, hasMore, loadMore };
}
