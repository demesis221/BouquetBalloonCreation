import React from 'react';
import { X } from 'lucide-react';

interface ChipProps {
  label: string;
  onRemove?: () => void;
  variant?: 'default' | 'outline';
}

export function Chip({ label, onRemove, variant = 'default' }: ChipProps) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors ${
        variant === 'default'
          ? 'bg-gray-100 text-gray-800 hover:bg-gray-200'
          : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
      }`}
    >
      <span>{label}</span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="hover:text-gray-900 transition-colors"
          aria-label={`Remove ${label}`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
