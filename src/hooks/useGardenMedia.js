import { useState } from 'react';
import gardenManifest from '../data/gardenManifest';

const BATCH_SIZE = 15;
const base = './assets/images/garden/';

const allItems = gardenManifest.map(m => ({
  ...m,
  url: base + encodeURIComponent(m.file)
}));

export default function useGardenMedia() {
  const [displayCount, setDisplayCount] = useState(BATCH_SIZE);

  const visible = allItems.slice(0, displayCount);
  const hasMore = displayCount < allItems.length;

  function loadMore() {
    setDisplayCount(prev => Math.min(prev + BATCH_SIZE, allItems.length));
  }

  return { items: visible, allItems, loading: false, hasMore, loadMore };
}
