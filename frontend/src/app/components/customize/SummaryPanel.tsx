import React from 'react';
import { FlowerOption, WrapOption, RibbonOption } from '../../../types';
import { formatPrice } from '../../../utils/priceCalc';
import { X } from 'lucide-react';

interface SummaryPanelProps {
  flowers: FlowerOption[];
  wrap?: WrapOption;
  ribbon?: RibbonOption;
  message?: string;
  totalPrice: number;
  onRemoveFlower?: (flowerId: string) => void;
}

export function SummaryPanel({
  flowers,
  wrap,
  ribbon,
  message,
  totalPrice,
  onRemoveFlower
}: SummaryPanelProps) {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 space-y-6 sticky top-24">
      <h3 className="text-lg font-medium">Your Custom Bouquet</h3>

      {/* Flowers */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">Flowers</h4>
        {flowers.length === 0 ? (
          <p className="text-sm text-gray-500">No flowers selected yet</p>
        ) : (
          <div className="space-y-2">
            {flowers.map((flower) => (
              <div key={flower.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 flex-1">
                  <div
                    className="w-8 h-8 rounded-lg bg-cover bg-center flex-shrink-0"
                    style={{ backgroundImage: `url(${flower.image})` }}
                  />
                  <span className="text-gray-900">{flower.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">{formatPrice(flower.price)}</span>
                  {onRemoveFlower && (
                    <button
                      onClick={() => onRemoveFlower(flower.id)}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                      aria-label={`Remove ${flower.name}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Wrapping */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">Wrapping</h4>
        {wrap ? (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-900">{wrap.name}</span>
            <span className="text-gray-600">{formatPrice(wrap.price)}</span>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Not selected</p>
        )}
      </div>

      {/* Ribbon */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">Ribbon</h4>
        {ribbon ? (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ background: ribbon.gradient }}
              />
              <span className="text-gray-900">{ribbon.name}</span>
            </div>
            <span className="text-gray-600">{formatPrice(ribbon.price)}</span>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Not selected</p>
        )}
      </div>

      {/* Message */}
      {message && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700">Message</h4>
          <p className="text-sm text-gray-600 italic">"{message}"</p>
        </div>
      )}

      {/* Total */}
      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-base font-medium">Total</span>
          <span className="text-xl font-medium">{formatPrice(totalPrice)}</span>
        </div>
      </div>
    </div>
  );
}
