import React from 'react';
import { FilterState } from '../../../types';
import { Chip } from '../ui/Chip';
import { formatPrice } from '../../../utils/priceCalc';

interface ActiveFilterChipsProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onReset: () => void;
}

export function ActiveFilterChips({ filters, onFilterChange, onReset }: ActiveFilterChipsProps) {
  const activeFilters: Array<{ label: string; onRemove: () => void }> = [];

  // Search
  if (filters.search) {
    activeFilters.push({
      label: `Search: "${filters.search}"`,
      onRemove: () => onFilterChange({ search: '' })
    });
  }

  // Price range
  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1200) {
    activeFilters.push({
      label: `Price: ${formatPrice(filters.priceRange[0])} - ${formatPrice(filters.priceRange[1])}`,
      onRemove: () => onFilterChange({ priceRange: [0, 1200] })
    });
  }

  // Color
  if (filters.color !== 'All') {
    activeFilters.push({
      label: `Color: ${filters.color}`,
      onRemove: () => onFilterChange({ color: 'All' })
    });
  }

  // In stock
  if (filters.inStock) {
    activeFilters.push({
      label: 'In Stock Only',
      onRemove: () => onFilterChange({ inStock: false })
    });
  }

  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-gray-600">Active filters:</span>
      {activeFilters.map((filter, index) => (
        <Chip key={index} label={filter.label} onRemove={filter.onRemove} />
      ))}
      <button
        onClick={onReset}
        className="text-sm text-gray-600 hover:text-gray-900 underline transition-colors"
      >
        Clear all
      </button>
    </div>
  );
}
