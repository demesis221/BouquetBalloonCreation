import React, { useState, useEffect } from 'react';
import { Search, Trash2, Phone, Calendar } from 'lucide-react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { Order } from '../../../types';
import { mockOrders } from '../../../data/mockOrders';
import { formatPrice } from '../../../utils/priceCalc';
import { formatDateTime, formatDate } from '../../../utils/format';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Card } from '../../components/ui/card';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '../../components/ui/alert-dialog';
import { toast } from 'sonner';

export function Orders() {
  const [orders, setOrders] = useLocalStorage<Order[]>('orders', mockOrders);
  const [search, setSearch] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Manage Orders - Admin';
  }, []);

  const filteredOrders = orders.filter(
    (o) =>
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerContact.includes(search) ||
      o.bouquetName?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = () => {
    if (orderToDelete) {
      setOrders(orders.filter((o) => o.id !== orderToDelete));
      toast.success('Order deleted successfully');
      setDeleteDialogOpen(false);
      setOrderToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-medium mb-2">Manage Orders</h1>
        <p className="text-gray-600">{orders.length} total orders</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search by customer, contact, or bouquet..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <EmptyState
          title="No orders found"
          description={search ? 'Try adjusting your search' : 'No orders have been placed yet'}
        />
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Order Info */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">{order.customerName}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Phone className="w-4 h-4" />
                          {order.customerContact}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Needed: {formatDate(order.dateNeeded)}
                        </span>
                      </div>
                    </div>
                    <Badge variant={order.status === 'completed' ? 'default' : 'secondary'}>
                      {order.status}
                    </Badge>
                  </div>

                  {/* Bouquet Details */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    {order.bouquetName ? (
                      <div>
                        <p className="font-medium text-gray-900">{order.bouquetName}</p>
                        <p className="text-sm text-gray-600">Pre-made Bouquet</p>
                      </div>
                    ) : (
                      <div>
                        <p className="font-medium text-gray-900">Custom Bouquet</p>
                        {order.customBouquet && (
                          <div className="text-sm text-gray-600 mt-1">
                            <p>{order.customBouquet.flowers.length} flowers selected</p>
                            {order.customBouquet.wrap && <p>Wrap: {order.customBouquet.wrap.name}</p>}
                            {order.customBouquet.ribbon && <p>Ribbon: {order.customBouquet.ribbon.name}</p>}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Message */}
                  {order.message && (
                    <div className="border-l-2 border-gray-300 pl-4">
                      <p className="text-sm text-gray-600 italic">"{order.message}"</p>
                    </div>
                  )}

                  <div className="text-sm text-gray-500">
                    Ordered: {formatDateTime(order.createdAt)}
                  </div>
                </div>

                {/* Actions & Price */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-4 lg:w-48">
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Total</p>
                    <p className="text-2xl font-medium">{formatPrice(order.totalPrice)}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setOrderToDelete(order.id);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Order</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this order? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
