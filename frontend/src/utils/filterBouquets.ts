import { Bouquet, FilterState } from '../types';

export function filterBouquets(bouquets: Bouquet[], filters: FilterState): Bouquet[] {
  let filtered = [...bouquets];

  // Search filter
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (b) =>
        b.name.toLowerCase().includes(searchLower) ||
        b.description.toLowerCase().includes(searchLower) ||
        b.tags?.some((tag) => tag.toLowerCase().includes(searchLower))
    );
  }

  // Price range filter
  filtered = filtered.filter(
    (b) => b.price >= filters.priceRange[0] && b.price <= filters.priceRange[1]
  );

  // In stock filter
  if (filters.inStock) {
    filtered = filtered.filter((b) => b.inStock);
  }

  // Color filter
  if (filters.color !== 'All') {
    filtered = filtered.filter((b) => b.colors.includes(filters.color));
  }

  // Sort
  switch (filters.sort) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'featured':
      filtered.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
      break;
  }

  return filtered;
}
