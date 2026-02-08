import React, { useState, useEffect, useMemo } from 'react';
import { useMediaQuery } from '../../../hooks/useMediaQuery';
import { useDebounce } from '../../../hooks/useDebounce';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { Bouquet, FilterState } from '../../../types';
import { mockBouquets } from '../../../data/mockBouquets';
import { filterBouquets } from '../../../utils/filterBouquets';
import { FiltersPanel } from '../../components/shop/FiltersPanel';
import { ActiveFilterChips } from '../../components/shop/ActiveFilterChips';
import { BouquetGrid } from '../../components/shop/BouquetGrid';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../../components/ui/sheet';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from '../../components/ui/pagination';
import { SlidersHorizontal, Flower2 } from 'lucide-react';
import { motion } from 'motion/react';

const ITEMS_PER_PAGE = 6;

const defaultFilters: FilterState = {
  search: '',
  priceRange: [0, 1200],
  sort: 'featured',
  inStock: false,
  color: 'All'
};

export function Shop() {
  const [bouquets] = useLocalStorage<Bouquet[]>('bouquets', mockBouquets);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [currentPage, setCurrentPage] = useState(1);
  const isMobile = useMediaQuery('(max-width: 1024px)');
  
  const debouncedSearch = useDebounce(filters.search, 300);

  useEffect(() => {
    document.title = 'Shop Bouquets - Petal & Stem';
  }, []);

  // Filter bouquets
  const filteredBouquets = useMemo(() => {
    return filterBouquets(bouquets, { ...filters, search: debouncedSearch });
  }, [bouquets, filters, debouncedSearch]);

  // Pagination
  const totalPages = Math.ceil(filteredBouquets.length / ITEMS_PER_PAGE);
  const paginatedBouquets = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredBouquets.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredBouquets, currentPage]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleReset = () => {
    setFilters(defaultFilters);
  };

  const FiltersPanelComponent = (
    <FiltersPanel filters={filters} onFilterChange={handleFilterChange} onReset={handleReset} />
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-light mb-4">Shop Bouquets</h1>
        <p className="text-lg text-gray-600">Discover our curated collection of premium arrangements</p>
      </motion.div>

      <div className="flex gap-8">
        {/* Desktop Filters Sidebar */}
        {!isMobile && (
          <aside className="w-64 flex-shrink-0">
            <div className="sticky top-24">{FiltersPanelComponent}</div>
          </aside>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Mobile Filters Button + Active Chips */}
          <div className="flex flex-col gap-4 mb-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                <span className="font-medium text-gray-900">{filteredBouquets.length}</span> bouquet
                {filteredBouquets.length !== 1 ? 's' : ''} found
              </p>

              {isMobile && (
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm">
                      <SlidersHorizontal className="w-4 h-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    {FiltersPanelComponent}
                  </SheetContent>
                </Sheet>
              )}
            </div>

            <ActiveFilterChips
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleReset}
            />
          </div>

          {/* Bouquets Grid */}
          {paginatedBouquets.length > 0 ? (
            <>
              <BouquetGrid bouquets={paginatedBouquets} />

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                          className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => setCurrentPage(page)}
                            isActive={currentPage === page}
                            className="cursor-pointer"
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}

                      <PaginationItem>
                        <PaginationNext
                          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                          className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              icon={Flower2}
              title="No bouquets found"
              description="Try adjusting your filters to see more results"
              action={
                <Button onClick={handleReset} variant="outline">
                  Clear Filters
                </Button>
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
