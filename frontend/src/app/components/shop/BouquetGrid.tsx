import React from 'react';
import { Bouquet } from '../../../types';
import { BouquetCard } from './BouquetCard';

interface BouquetGridProps {
  bouquets: Bouquet[];
}

export function BouquetGrid({ bouquets }: BouquetGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {bouquets.map((bouquet, index) => (
        <BouquetCard key={bouquet.id} bouquet={bouquet} index={index} />
      ))}
    </div>
  );
}
