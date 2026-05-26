import { useMemo } from 'react';
import { mockDb } from '../lib/mockDb';

export function useNotifications() {
  return useMemo(() => mockDb.findAll('notifications'), []);
}

export function useNotificationsByStatus(status) {
  return useMemo(() =>
    mockDb.where('notifications', n => n.status === status), [status]);
}

export function useLocalRecommendations() {
  return useMemo(() => mockDb.findAll('local_recommendations'), []);
}

export function useRecommendationsByCategory(category) {
  return useMemo(() =>
    mockDb.where('local_recommendations', r => r.category === category), [category]);
}
