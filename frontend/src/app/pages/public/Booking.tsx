import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Calendar, User, Phone } from 'lucide-react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { Bouquet, CustomBouquet, Order } from '../../../types';
import { mockOrders } from '../../../data/mockOrders';
import { formatPrice } from '../../../utils/priceCalc';
import { validateRequired, validatePhone, validateDate } from '../../../utils/validators';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { toast } from 'sonner';

export function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const [orders, setOrders] = useLocalStorage<Order[]>('orders', mockOrders);

  const bouquet = location.state?.bouquet as Bouquet | undefined;
  const customBouquet = location.state?.customBouquet as CustomBouquet | undefined;

  const [formData, setFormData] = useState({
    customerName: '',
    customerContact: '',
    dateNeeded: '',
    message: customBouquet?.message || ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    document.title = 'Booking - Petal & Stem';
    if (!bouquet && !customBouquet) {
      navigate('/shop');
    }
  }, [bouquet, customBouquet, navigate]);

  const totalPrice = bouquet?.price || customBouquet?.totalPrice || 0;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!validateRequired(formData.customerName)) {
      newErrors.customerName = 'Name is required';
    }

    if (!validateRequired(formData.customerContact)) {
      newErrors.customerContact = 'Contact number is required';
    } else if (!validatePhone(formData.customerContact)) {
      newErrors.customerContact = 'Please enter a valid Philippine mobile number';
    }

    if (!validateRequired(formData.dateNeeded)) {
      newErrors.dateNeeded = 'Date needed is required';
    } else if (!validateDate(formData.dateNeeded)) {
      newErrors.dateNeeded = 'Date must be today or in the future';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const newOrder: Order = {
        id: `o${Date.now()}`,
        customerName: formData.customerName,
        customerContact: formData.customerContact,
        dateNeeded: formData.dateNeeded,
        bouquetId: bouquet?.id,
        bouquetName: bouquet?.name,
        customBouquet: customBouquet,
        totalPrice,
        message: formData.message,
        createdAt: new Date().toISOString(),
        status: 'pending'
      };

      setOrders([newOrder, ...orders]);
      setIsSubmitting(false);
      setOrderComplete(true);
      toast.success('Order placed successfully!');
    }, 1000);
  };

  if (orderComplete) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-light mb-4">Order Confirmed!</h1>
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your order. We'll contact you shortly to confirm the details.
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate('/')}>Back to Home</Button>
            <Button variant="outline" onClick={() => navigate('/shop')}>
              Continue Shopping
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-light mb-4">Complete Your Order</h1>
        <p className="text-lg text-gray-600">Just a few more details to finish your booking</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Name */}
              <div className="space-y-2">
                <Label htmlFor="customerName">
                  <User className="w-4 h-4 inline mr-2" />
                  Full Name *
                </Label>
                <Input
                  id="customerName"
                  type="text"
                  placeholder="Juan Dela Cruz"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className={errors.customerName ? 'border-red-500' : ''}
                />
                {errors.customerName && (
                  <p className="text-sm text-red-600">{errors.customerName}</p>
                )}
              </div>

              {/* Contact Number */}
              <div className="space-y-2">
                <Label htmlFor="customerContact">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Contact Number *
                </Label>
                <Input
                  id="customerContact"
                  type="tel"
                  placeholder="+63 917 123 4567"
                  value={formData.customerContact}
                  onChange={(e) => setFormData({ ...formData, customerContact: e.target.value })}
                  className={errors.customerContact ? 'border-red-500' : ''}
                />
                {errors.customerContact && (
                  <p className="text-sm text-red-600">{errors.customerContact}</p>
                )}
              </div>

              {/* Date Needed */}
              <div className="space-y-2">
                <Label htmlFor="dateNeeded">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Date Needed *
                </Label>
                <Input
                  id="dateNeeded"
                  type="date"
                  value={formData.dateNeeded}
                  onChange={(e) => setFormData({ ...formData, dateNeeded: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className={errors.dateNeeded ? 'border-red-500' : ''}
                />
                {errors.dateNeeded && (
                  <p className="text-sm text-red-600">{errors.dateNeeded}</p>
                )}
              </div>

              {/* Message */}
              {!customBouquet && (
                <div className="space-y-2">
                  <Label htmlFor="message">Message (Optional)</Label>
                  <Input
                    id="message"
                    type="text"
                    placeholder="Add a personal message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Confirm Order'}
              </Button>
            </form>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <h2 className="text-xl font-medium mb-6">Order Summary</h2>

            {bouquet && (
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <img src={bouquet.image} alt={bouquet.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{bouquet.name}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{bouquet.description}</p>
                  </div>
                </div>
              </div>
            )}

            {customBouquet && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Custom Bouquet</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>{customBouquet.flowers.length} flowers selected</p>
                    {customBouquet.wrap && <p>Wrapping: {customBouquet.wrap.name}</p>}
                    {customBouquet.ribbon && <p>Ribbon: {customBouquet.ribbon.name}</p>}
                  </div>
                </div>
              </div>
            )}

            <div className="border-t border-gray-200 mt-6 pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600">Delivery</span>
                <span className="font-medium">Free</span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <span className="text-lg font-medium">Total</span>
                <span className="text-2xl font-medium">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-600 space-y-2">
              <p>• Same-day delivery for orders before 2 PM</p>
              <p>• We'll call to confirm your order</p>
              <p>• Payment upon delivery</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
