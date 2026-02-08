import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { FilterState, ColorFilter, SortOption } from '../../../types';
import { RangeSlider } from '../ui/RangeSlider';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { formatPrice } from '../../../utils/priceCalc';

interface FiltersPanelProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onReset: () => void;
}

const colorOptions: ColorFilter[] = ['All', 'Pink', 'Yellow', 'Purple', 'White', 'Mixed'];

export function FiltersPanel({ filters, onFilterChange, onReset }: FiltersPanelProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-gray-700" />
          <h2 className="text-lg font-medium">Filters</h2>
        </div>
        <Button variant="ghost" size="sm" onClick={onReset}>
          Reset
        </Button>
      </div>

      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="search">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            id="search"
            type="text"
            placeholder="Search bouquets..."
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="pl-9"
          />
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <RangeSlider
          label="Price Range"
          min={0}
          max={1200}
          step={50}
          value={filters.priceRange}
          onValueChange={(value) => onFilterChange({ priceRange: value })}
          formatLabel={formatPrice}
        />
      </div>

      {/* Sort */}
      <div className="space-y-2">
        <Label htmlFor="sort">Sort By</Label>
        <Select
          value={filters.sort}
          onValueChange={(value: SortOption) => onFilterChange({ sort: value })}
        >
          <SelectTrigger id="sort">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Color Filter */}
      <div className="space-y-2">
        <Label>Color</Label>
        <div className="grid grid-cols-2 gap-2">
          {colorOptions.map((color) => (
            <button
              key={color}
              onClick={() => onFilterChange({ color })}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                filters.color === color
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock Toggle */}
      <div className="flex items-center justify-between">
        <Label htmlFor="inStock">In Stock Only</Label>
        <Switch
          id="inStock"
          checked={filters.inStock}
          onCheckedChange={(checked) => onFilterChange({ inStock: checked })}
        />
      </div>
    </div>
  );
}
