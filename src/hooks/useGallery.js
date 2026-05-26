import { useMemo } from 'react';
import { mockDb } from '../lib/mockDb';

export function useGalleryImages() {
  return useMemo(() => mockDb.findAll('gallery_images'), []);
}

export function useGalleryByCategory(category) {
  return useMemo(() =>
    mockDb.where('gallery_images', img => img.category === category), [category]);
}

export function useSlideshowImages() {
  return useMemo(() =>
    mockDb.where('gallery_images', img => img.showInSlideshow)
      .sort((a, b) => a.sortOrder - b.sortOrder), []);
}

export function useGalleryCategories() {
  return useMemo(() => {
    const cats = {};
    mockDb.findAll('gallery_images').forEach(img => {
      cats[img.category] = (cats[img.category] || 0) + 1;
    });
    return cats;
  }, []);
}
