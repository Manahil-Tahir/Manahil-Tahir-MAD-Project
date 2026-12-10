export const PRICE_RANGES = [
  { id: 'any', label: 'Any price', min: 0, max: Infinity },
  { id: 'under-500', label: 'Under Rs. 500', min: 0, max: 499 },
  { id: '500-1000', label: 'Rs. 500 - 1,000', min: 500, max: 1000 },
  { id: 'over-1000', label: 'Above Rs. 1,000', min: 1001, max: Infinity },
];

export const SORT_OPTIONS = [
  { id: 'popular', label: 'Popular' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

// Search: every word typed must appear in the product name (case-insensitive).
export function filterProducts(list, { query = '', categoryId = 'all', categoryIds = [], priceRangeId = 'any', inStockOnly = false }) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const range = PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
  return list.filter((p) => {
    const searchable = `${p.name || ''} ${p.description || ''} ${p.categoryId || ''}`.toLowerCase();
    if (words.length && !words.every((w) => searchable.includes(w))) return false;
    const selected = Array.isArray(categoryIds) ? categoryIds : [];
    if (selected.length && !selected.includes(p.categoryId)) return false;
    if (!selected.length && categoryId !== 'all' && p.categoryId !== categoryId) return false;
    if (p.price < range.min || p.price > range.max) return false;
    if (inStockOnly && p.stock <= 0) return false;
    return true;
  });
}

export function sortProducts(list, sortId) {
  const copy = [...list];
  if (sortId === 'price-asc') copy.sort((a, b) => a.price - b.price);
  else if (sortId === 'price-desc') copy.sort((a, b) => b.price - a.price);
  else copy.sort((a, b) => b.popularity - a.popularity);
  return copy;
}
