import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { FlowerOption, WrapOption, RibbonOption, CustomBouquet } from '../../../types';
import { mockFlowers } from '../../../data/mockFlowers';
import { mockWraps } from '../../../data/mockWraps';
import { mockRibbons } from '../../../data/mockRibbons';
import { calculateCustomBouquetPrice } from '../../../utils/priceCalc';
import { Stepper } from '../../components/customize/Stepper';
import { SummaryPanel } from '../../components/customize/SummaryPanel';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { toast } from 'sonner';

const steps = [
  { id: 1, label: 'Flowers' },
  { id: 2, label: 'Wrapping' },
  { id: 3, label: 'Ribbon' },
  { id: 4, label: 'Message' }
];

const ITEMS_PER_PAGE = 8;

export function CustomizeBouquet() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedFlowers, setSelectedFlowers] = useState<FlowerOption[]>([]);
  const [selectedWrap, setSelectedWrap] = useState<WrapOption | undefined>();
  const [selectedRibbon, setSelectedRibbon] = useState<RibbonOption | undefined>();
  const [message, setMessage] = useState('');
  const [flowerPage, setFlowerPage] = useState(1);
  const [flowerTypeFilter, setFlowerTypeFilter] = useState<string>('All');

  useEffect(() => {
    document.title = 'Customize Bouquet - Petal & Stem';
  }, []);

  const totalPrice = calculateCustomBouquetPrice(selectedFlowers, selectedWrap, selectedRibbon);

  const availableFlowers = mockFlowers.filter((f) => f.inStock);
  const filteredFlowers =
    flowerTypeFilter === 'All'
      ? availableFlowers
      : availableFlowers.filter((f) => f.type === flowerTypeFilter);
  
  const flowerTypes = ['All', ...Array.from(new Set(availableFlowers.map((f) => f.type)))];
  const totalFlowerPages = Math.ceil(filteredFlowers.length / ITEMS_PER_PAGE);
  const paginatedFlowers = filteredFlowers.slice(
    (flowerPage - 1) * ITEMS_PER_PAGE,
    flowerPage * ITEMS_PER_PAGE
  );

  const handleFlowerToggle = (flower: FlowerOption) => {
    setSelectedFlowers((prev) => {
      const exists = prev.find((f) => f.id === flower.id);
      if (exists) {
        return prev.filter((f) => f.id !== flower.id);
      }
      return [...prev, flower];
    });
  };

  const handleNext = () => {
    if (currentStep === 1 && selectedFlowers.length === 0) {
      toast.error('Please select at least one flower');
      return;
    }
    if (currentStep === 2 && !selectedWrap) {
      toast.error('Please select a wrapping style');
      return;
    }
    if (currentStep === 3 && !selectedRibbon) {
      toast.error('Please select a ribbon');
      return;
    }
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Navigate to booking with custom bouquet
      const customBouquet: CustomBouquet = {
        flowers: selectedFlowers,
        wrap: selectedWrap,
        ribbon: selectedRibbon,
        message,
        totalPrice
      };
      navigate('/booking', { state: { customBouquet } });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-light mb-4">Create Your Custom Bouquet</h1>
        <p className="text-lg text-gray-600">Design a one-of-a-kind arrangement in 4 easy steps</p>
      </motion.div>

      {/* Stepper */}
      <div className="mb-12">
        <Stepper steps={steps} currentStep={currentStep} />
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {/* Step 1: Flowers */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-medium mb-6">Choose Your Flowers</h2>

                {/* Flower Type Filter */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {flowerTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setFlowerTypeFilter(type);
                        setFlowerPage(1);
                      }}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        flowerTypeFilter === type
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                {/* Flowers Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {paginatedFlowers.map((flower) => {
                    const isSelected = selectedFlowers.some((f) => f.id === flower.id);
                    return (
                      <button
                        key={flower.id}
                        onClick={() => handleFlowerToggle(flower)}
                        className={`relative rounded-xl overflow-hidden border-2 transition-all ${
                          isSelected ? 'border-gray-900 shadow-lg' : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <div className="aspect-square bg-gray-100">
                          <img src={flower.image} alt={flower.name} className="w-full h-full object-cover" />
                        </div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                        <div className="p-3 bg-white">
                          <p className="text-sm font-medium text-gray-900">{flower.name}</p>
                          <p className="text-xs text-gray-600">₱{flower.price}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Pagination */}
                {totalFlowerPages > 1 && (
                  <div className="flex justify-center gap-2">
                    {Array.from({ length: totalFlowerPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setFlowerPage(page)}
                        className={`w-8 h-8 rounded-lg transition-colors ${
                          flowerPage === page
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 2: Wrapping */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-medium mb-6">Choose Wrapping Style</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mockWraps.map((wrap) => {
                    const isSelected = selectedWrap?.id === wrap.id;
                    return (
                      <button
                        key={wrap.id}
                        onClick={() => setSelectedWrap(wrap)}
                        className={`relative rounded-xl overflow-hidden border-2 transition-all text-left ${
                          isSelected ? 'border-gray-900 shadow-lg' : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <div className="aspect-video bg-gray-100">
                          <img src={wrap.image} alt={wrap.name} className="w-full h-full object-cover" />
                        </div>
                        {isSelected && (
                          <div className="absolute top-3 right-3 w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                            <Check className="w-5 h-5 text-white" />
                          </div>
                        )}
                        <div className="p-4 bg-white">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-medium text-gray-900">{wrap.name}</h3>
                            <span className="text-sm font-medium">₱{wrap.price}</span>
                          </div>
                          <p className="text-sm text-gray-600">{wrap.style}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 3: Ribbon */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-medium mb-6">Choose Ribbon Color</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {mockRibbons.map((ribbon) => {
                    const isSelected = selectedRibbon?.id === ribbon.id;
                    return (
                      <button
                        key={ribbon.id}
                        onClick={() => setSelectedRibbon(ribbon)}
                        className={`relative rounded-xl p-6 border-2 transition-all ${
                          isSelected ? 'border-gray-900 shadow-lg' : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <div
                          className="w-full h-16 rounded-lg mb-4"
                          style={{ background: ribbon.gradient }}
                        />
                        {isSelected && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-gray-900">{ribbon.name}</p>
                          <p className="text-sm text-gray-600">₱{ribbon.price}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 4: Message */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-medium mb-6">Add a Personal Message</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="message">Message (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Write a heartfelt message for your recipient..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      maxLength={200}
                      className="resize-none"
                    />
                    <p className="text-sm text-gray-500 mt-2">{message.length}/200 characters</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <Button variant="outline" onClick={handleBack} className="flex-1">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {currentStep === 1 ? 'Cancel' : 'Back'}
            </Button>
            <Button onClick={handleNext} className="flex-1">
              {currentStep === 4 ? 'Proceed to Booking' : 'Next Step'}
              {currentStep < 4 && <ArrowRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
        </div>

        {/* Summary Panel */}
        <div className="lg:col-span-1">
          <SummaryPanel
            flowers={selectedFlowers}
            wrap={selectedWrap}
            ribbon={selectedRibbon}
            message={message}
            totalPrice={totalPrice}
            onRemoveFlower={(id) => setSelectedFlowers((prev) => prev.filter((f) => f.id !== id))}
          />
        </div>
      </div>
    </div>
  );
}
