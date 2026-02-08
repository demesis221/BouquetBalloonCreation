import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Check, X } from 'lucide-react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { Bouquet } from '../../../types';
import { mockBouquets } from '../../../data/mockBouquets';
import { formatPrice } from '../../../utils/priceCalc';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { BouquetCard } from '../../components/shop/BouquetCard';

export function BouquetDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [bouquets] = useLocalStorage<Bouquet[]>('bouquets', mockBouquets);
  const [selectedImage, setSelectedImage] = useState(0);

  const bouquet = bouquets.find((b) => b.id === id);

  useEffect(() => {
    if (bouquet) {
      document.title = `${bouquet.name} - Petal & Stem`;
    }
  }, [bouquet]);

  if (!bouquet) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-2xl font-medium mb-4">Bouquet not found</h2>
        <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
      </div>
    );
  }

  const images = bouquet.images || [bouquet.image];
  const relatedBouquets = bouquets
    .filter((b) => b.id !== bouquet.id && b.colors.some((c) => bouquet.colors.includes(c)))
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-8"
      >
        <Button variant="ghost" size="sm" onClick={() => navigate('/shop')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Shop
        </Button>
      </motion.div>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Images */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Main Image */}
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 mb-4">
            <img
              src={images[selectedImage]}
              alt={bouquet.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail Gallery */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? 'border-gray-900' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt={`${bouquet.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col"
        >
          {/* Badges */}
          <div className="flex gap-2 mb-4">
            {bouquet.featured && <Badge>Featured</Badge>}
            <Badge variant={bouquet.inStock ? 'default' : 'destructive'}>
              {bouquet.inStock ? (
                <>
                  <Check className="w-3 h-3 mr-1" /> In Stock
                </>
              ) : (
                <>
                  <X className="w-3 h-3 mr-1" /> Out of Stock
                </>
              )}
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-light mb-4">{bouquet.name}</h1>
          <p className="text-3xl font-medium mb-6">{formatPrice(bouquet.price)}</p>

          <div className="prose prose-gray mb-8">
            <p className="text-gray-700 text-lg leading-relaxed">{bouquet.description}</p>
          </div>

          {/* Colors */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Colors</h3>
            <div className="flex gap-3">
              {bouquet.colors.map((color) => (
                <div key={color} className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-full border border-gray-300"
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
                  />
                  <span className="text-sm text-gray-700">{color}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <Button
              size="lg"
              className="w-full"
              disabled={!bouquet.inStock}
              onClick={() => navigate('/booking', { state: { bouquet } })}
            >
              {bouquet.inStock ? 'Order Now' : 'Out of Stock'}
            </Button>
            <Button variant="outline" size="lg" className="w-full" asChild>
              <Link to="/customize">Or Customize Your Own</Link>
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-8 border-t border-gray-200 space-y-4 text-sm text-gray-600">
            <p>• Same-day delivery available for orders before 2 PM</p>
            <p>• Guaranteed fresh for up to 7 days with proper care</p>
            <p>• Each bouquet is handcrafted by our expert florists</p>
          </div>
        </motion.div>
      </div>

      {/* Related Bouquets */}
      {relatedBouquets.length > 0 && (
        <section>
          <h2 className="text-3xl font-light mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedBouquets.map((b, index) => (
              <BouquetCard key={b.id} bouquet={b} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
