import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Edit, Trash2, Search, AlertTriangle } from 'lucide-react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { Bouquet, StockItem } from '../../../types';
import { mockBouquets } from '../../../data/mockBouquets';
import { mockStockItems } from '../../../data/mockStockItems';
import { formatPrice } from '../../../utils/priceCalc';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Modal } from '../../components/ui/Modal';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '../../components/ui/table';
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

export function Stock() {
  const [bouquets] = useLocalStorage<Bouquet[]>('bouquets', mockBouquets);
  const [stockItems, setStockItems] = useLocalStorage<StockItem[]>('stock', mockStockItems);
  
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'in' | 'out' | 'low'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<StockItem | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    unit: '',
    reorderLevel: '',
    supplier: '',
    category: 'material' as 'flower' | 'material' | 'accessory'
  });

  useEffect(() => {
    document.title = 'Manage Stock - Admin';
  }, []);

  // Bouquet stock filter
  const filteredBouquets = useMemo(() => {
    let filtered = bouquets;
    
    if (stockFilter === 'in') {
      filtered = filtered.filter((b) => b.inStock);
    } else if (stockFilter === 'out') {
      filtered = filtered.filter((b) => !b.inStock);
    }
    
    if (search) {
      filtered = filtered.filter((b) =>
        b.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    return filtered;
  }, [bouquets, search, stockFilter]);

  // Stock items filter
  const filteredStockItems = useMemo(() => {
    let filtered = stockItems;
    
    if (stockFilter === 'low') {
      filtered = filtered.filter((item) => item.quantity <= item.reorderLevel);
    } else if (stockFilter === 'out') {
      filtered = filtered.filter((item) => item.quantity === 0);
    }
    
    if (search) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.supplier?.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    return filtered;
  }, [stockItems, search, stockFilter]);

  const lowStockCount = stockItems.filter((item) => item.quantity <= item.reorderLevel).length;

  const handleOpenModal = (item?: StockItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        quantity: item.quantity.toString(),
        unit: item.unit,
        reorderLevel: item.reorderLevel.toString(),
        supplier: item.supplier || '',
        category: item.category
      });
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        quantity: '',
        unit: '',
        reorderLevel: '',
        supplier: '',
        category: 'material'
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.quantity || !formData.unit || !formData.reorderLevel) {
      toast.error('Please fill in all required fields');
      return;
    }

    const itemData: StockItem = {
      id: editingItem?.id || `s${Date.now()}`,
      name: formData.name,
      quantity: parseInt(formData.quantity),
      unit: formData.unit,
      reorderLevel: parseInt(formData.reorderLevel),
      supplier: formData.supplier || undefined,
      category: formData.category
    };

    if (editingItem) {
      setStockItems(stockItems.map((item) => (item.id === editingItem.id ? itemData : item)));
      toast.success('Stock item updated successfully');
    } else {
      setStockItems([...stockItems, itemData]);
      toast.success('Stock item added successfully');
    }

    setModalOpen(false);
  };

  const handleDelete = () => {
    if (itemToDelete) {
      setStockItems(stockItems.filter((item) => item.id !== itemToDelete));
      toast.success('Stock item deleted successfully');
      setDeleteDialogOpen(false);
      setItemToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-medium mb-2">Stock Management</h1>
          <p className="text-gray-600">Monitor and manage inventory levels</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Add Stock Item
        </Button>
      </div>

      {/* Low Stock Alert */}
      {lowStockCount > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-orange-900">Low Stock Alert</p>
            <p className="text-sm text-orange-800">
              {lowStockCount} item{lowStockCount !== 1 ? 's' : ''} at or below reorder level
            </p>
          </div>
        </div>
      )}

      <Tabs defaultValue="bouquets" className="space-y-6">
        <TabsList>
          <TabsTrigger value="bouquets">Bouquet Stock</TabsTrigger>
          <TabsTrigger value="materials">Raw Materials</TabsTrigger>
        </TabsList>

        {/* Bouquet Stock Tab */}
        <TabsContent value="bouquets" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search bouquets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={stockFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStockFilter('all')}
              >
                All
              </Button>
              <Button
                variant={stockFilter === 'in' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStockFilter('in')}
              >
                In Stock
              </Button>
              <Button
                variant={stockFilter === 'out' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStockFilter('out')}
              >
                Out of Stock
              </Button>
            </div>
          </div>

          {/* Bouquets Table */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bouquet</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBouquets.map((bouquet) => (
                  <TableRow key={bouquet.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <img src={bouquet.image} alt={bouquet.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium">{bouquet.name}</p>
                          <p className="text-sm text-gray-600 line-clamp-1">{bouquet.description}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{formatPrice(bouquet.price)}</TableCell>
                    <TableCell>
                      <Badge variant={bouquet.inStock ? 'default' : 'destructive'}>
                        {bouquet.inStock ? 'In Stock' : 'Out of Stock'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        {/* Raw Materials Tab */}
        <TabsContent value="materials" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search materials..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={stockFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStockFilter('all')}
              >
                All
              </Button>
              <Button
                variant={stockFilter === 'low' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStockFilter('low')}
              >
                Low Stock
              </Button>
              <Button
                variant={stockFilter === 'out' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStockFilter('out')}
              >
                Out of Stock
              </Button>
            </div>
          </div>

          {/* Stock Items Table */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Reorder Level</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStockItems.map((item) => {
                  const isLow = item.quantity <= item.reorderLevel;
                  const isOut = item.quantity === 0;
                  
                  return (
                    <TableRow key={item.id} className={isOut ? 'bg-red-50' : isLow ? 'bg-orange-50' : ''}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>
                        <span className={isOut ? 'text-red-600' : isLow ? 'text-orange-600' : ''}>
                          {item.quantity} {item.unit}
                        </span>
                      </TableCell>
                      <TableCell>{item.reorderLevel} {item.unit}</TableCell>
                      <TableCell className="text-gray-600">{item.supplier || '—'}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleOpenModal(item)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setItemToDelete(item.id);
                              setDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title={editingItem ? 'Edit Stock Item' : 'Add New Stock Item'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Item Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="quantity">Quantity *</Label>
              <Input
                id="quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="unit">Unit *</Label>
              <Input
                id="unit"
                placeholder="stems, rolls, etc."
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="reorderLevel">Reorder Level *</Label>
            <Input
              id="reorderLevel"
              type="number"
              value={formData.reorderLevel}
              onChange={(e) => setFormData({ ...formData, reorderLevel: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="supplier">Supplier</Label>
            <Input
              id="supplier"
              value={formData.supplier}
              onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="category">Category *</Label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            >
              <option value="flower">Flower</option>
              <option value="material">Material</option>
              <option value="accessory">Accessory</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {editingItem ? 'Update' : 'Add'} Item
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Stock Item</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this item? This action cannot be undone.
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
