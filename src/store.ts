export const CART_STORAGE_KEY = 'paw-and-pine:cart';

export function readCart(storage: Pick<Storage, 'getItem'>, productIds: string[]): Record<string, number> {
  try {
    const saved: unknown = JSON.parse(storage.getItem(CART_STORAGE_KEY) || '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([id, quantity]) =>
      productIds.includes(id) && typeof quantity === 'number' && Number.isSafeInteger(quantity) && quantity > 0
    ));
  } catch {
    return {};
  }
}

export function matchesAge(ageMonths: number, filter: string): boolean {
  return filter === 'Any age' || (filter === 'Under 3 months' ? ageMonths < 3 : ageMonths >= 3);
}
