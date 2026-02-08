import React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';

interface RangeSliderProps {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  label?: string;
  formatLabel?: (value: number) => string;
}

export function RangeSlider({
  min,
  max,
  step = 1,
  value,
  onValueChange,
  label,
  formatLabel = (v) => v.toString()
}: RangeSliderProps) {
  return (
    <div className="space-y-3">
      {label && (
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">{label}</label>
          <span className="text-sm text-gray-600">
            {formatLabel(value[0])} - {formatLabel(value[1])}
          </span>
        </div>
      )}
      <SliderPrimitive.Root
        className="relative flex items-center select-none touch-none w-full h-5"
        min={min}
        max={max}
        step={step}
        value={value}
        onValueChange={onValueChange}
      >
        <SliderPrimitive.Track className="bg-gray-200 relative grow rounded-full h-1.5">
          <SliderPrimitive.Range className="absolute bg-gray-900 rounded-full h-full" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          className="block w-4 h-4 bg-white border-2 border-gray-900 rounded-full hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          aria-label="Minimum value"
        />
        <SliderPrimitive.Thumb
          className="block w-4 h-4 bg-white border-2 border-gray-900 rounded-full hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          aria-label="Maximum value"
        />
      </SliderPrimitive.Root>
    </div>
  );
}
