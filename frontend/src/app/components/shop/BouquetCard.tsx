import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Bouquet } from '../../../types';
import { formatPrice } from '../../../utils/priceCalc';
import { Badge } from '../ui/badge';

interface BouquetCardProps {
  bouquet: Bouquet;
  index?: number;
}

export function BouquetCard({ bouquet, index = 0 }: BouquetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <Link to={`/bouquet/${bouquet.id}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4] mb-4">
          <motion.img
            src={bouquet.image}
            alt={bouquet.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {bouquet.featured && (
              <Badge className="bg-white text-gray-900 shadow-sm">Featured</Badge>
            )}
            {!bouquet.inStock && (
              <Badge variant="destructive" className="shadow-sm">Out of Stock</Badge>
            )}
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        </div>

        <div className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
              {bouquet.name}
            </h3>
            <span className="font-medium text-gray-900 whitespace-nowrap">
              {formatPrice(bouquet.price)}
            </span>
          </div>
          
          <p className="text-sm text-gray-600 line-clamp-2">{bouquet.description}</p>
          
          {/* Color dots */}
          {bouquet.colors.length > 0 && (
            <div className="flex items-center gap-1.5">
              {bouquet.colors.slice(0, 3).map((color, idx) => (
                <div
                  key={idx}
                  className="w-3 h-3 rounded-full border border-gray-300"
                  style={{
                    backgroundColor:
                      color === 'Pink'
                        ? '#ffc0cb'
                        : color === 'Yellow'
                        ? '#ffd700'
                        : color === 'Purple'
                        ? '#dda0dd'
                        : color === 'White'
                        ? '#ffffff'
                        : '#f0f0f0'
                  }}
                  title={color}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
