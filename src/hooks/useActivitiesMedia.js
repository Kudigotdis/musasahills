import activitiesManifest from '../data/activitiesManifest';

const base = './assets/images/activities/';

const allItems = activitiesManifest.map(m => ({
  ...m,
  url: base + encodeURIComponent(m.file)
}));

export default function useActivitiesMedia() {
  return { items: allItems, loading: false };
}
