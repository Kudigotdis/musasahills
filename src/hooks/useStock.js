import { useMemo } from 'react';
import { mockDb } from '../lib/mockDb';

export function useStockItems() {
  return useMemo(() => mockDb.findAll('stock_items'), []);
}

export function useStockItem(itemId) {
  return useMemo(() => mockDb.findById('stock_items', itemId), [itemId]);
}

export function useLowStock() {
  return useMemo(() =>
    mockDb.findAll('stock_items').filter(i => i.currentCount < i.parLevel), []);
}

export function useOutOfStock() {
  return useMemo(() =>
    mockDb.findAll('stock_items').filter(i => i.currentCount === 0), []);
}

export function useStockAudits() {
  return useMemo(() => mockDb.findAll('stock_audits'), []);
}

export function useShoppingList() {
  return useMemo(() =>
    mockDb.findAll('stock_items')
      .filter(i => i.currentCount < i.parLevel)
      .map(i => ({ ...i, orderQuantity: i.parLevel - i.currentCount })), []);
}

export function useSpareParts() {
  return useMemo(() => mockDb.findAll('spare_parts'), []);
}
