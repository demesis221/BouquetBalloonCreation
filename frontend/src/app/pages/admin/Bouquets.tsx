import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { Bouquet } from '../../../types';
import { mockBouquets } from '../../../data/mockBouquets';
import { formatPrice } from '../../../utils/priceCalc';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Switch } from '../../components/ui/switch';
import { Badge } from '../../components/ui/badge';
import { Modal } from '../../components/ui/Modal';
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

export function Bouquets() {
  const [bouquets, setBouquets] = useLocalStorage<Bouquet[]>('bouquets', mockBouquets);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBouquet, setEditingBouquet] = useState<Bouquet | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bouquetToDelete, setBouquetToDelete] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    colors: '',
    inStock: true,
    featured: false,
    tags: ''
  });

  useEffect(() => {
    document.title = 'Manage Bouquets - Admin';
  }, []);

  const filteredBouquets = bouquets.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenModal = (bouquet?: Bouquet) => {
    if (bouquet) {
      setEditingBouquet(bouquet);
      setFormData({
        name: bouquet.name,
        description: bouquet.description,
        price: bouquet.price.toString(),
        image: bouquet.image,
        colors: bouquet.colors.join(', '),
        inStock: bouquet.inStock,
        featured: bouquet.featured || false,
        tags: bouquet.tags?.join(', ') || ''
      });
    } else {
      setEditingBouquet(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        image: '',
        colors: '',
        inStock: true,
        featured: false,
        tags: ''
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.price || !formData.image) {
      toast.error('Please fill in all required fields');
      return;
    }

    const bouquetData: Bouquet = {
      id: editingBouquet?.id || `b${Date.now()}`,
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      image: formData.image,
      colors: formData.colors.split(',').map((c) => c.trim()).filter(Boolean),
      inStock: formData.inStock,
      featured: formData.featured,
      tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
      createdAt: editingBouquet?.createdAt || new Date().toISOString()
    };

    if (editingBouquet) {
      setBouquets(bouquets.map((b) => (b.id === editingBouquet.id ? bouquetData : b)));
      toast.success('Bouquet updated successfully');
    } else {
      setBouquets([bouquetData, ...bouquets]);
      toast.success('Bouquet added successfully');
    }

    setModalOpen(false);
  };

  const handleDelete = () => {
    if (bouquetToDelete) {
      setBouquets(bouquets.filter((b) => b.id !== bouquetToDelete));
      toast.success('Bouquet deleted successfully');
      setDeleteDialogOpen(false);
      setBouquetToDelete(null);
    }
  };

  const toggleStock = (id: string) => {
    setBouquets(bouquets.map((b) => (b.id === id ? { ...b, inStock: !b.inStock } : b)));
    toast.success('Stock status updated');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-medium mb-2">Manage Bouquets</h1>
          <p className="text-gray-600">{bouquets.length} total bouquets</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Add Bouquet
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search bouquets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Bouquets Grid */}
      {filteredBouquets.length === 0 ? (
        <EmptyState
          title="No bouquets found"
          description={search ? 'Try adjusting your search' : 'Add your first bouquet to get started'}
          action={!search && <Button onClick={() => handleOpenModal()}>Add Bouquet</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBouquets.map((bouquet) => (
            <div key={bouquet.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="aspect-[4/3] bg-gray-100">
                <img src={bouquet.image} alt={bouquet.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{bouquet.name}</h3>
                  <span className="font-medium">{formatPrice(bouquet.price)}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{bouquet.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant={bouquet.inStock ? 'default' : 'destructive'}>
                    {bouquet.inStock ? 'In Stock' : 'Out of Stock'}
                  </Badge>
                  {bouquet.featured && <Badge>Featured</Badge>}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleOpenModal(bouquet)}
                  >
                    <Edit className="w-3.5 h-3.5 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleStock(bouquet.id)}
                  >
                    Toggle Stock
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setBouquetToDelete(bouquet.id);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-600" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title={editingBouquet ? 'Edit Bouquet' : 'Add New Bouquet'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
            />
          </div>

          <div>
            <Label htmlFor="price">Price (₱) *</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="image">Image URL *</Label>
            <Input
              id="image"
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="colors">Colors (comma-separated)</Label>
            <Input
              id="colors"
              placeholder="Pink, White, Yellow"
              value={formData.colors}
              onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="tags">Tags (comma-separated)</Label>
            <Input
              id="tags"
              placeholder="romantic, elegant, premium"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="inStock">In Stock</Label>
            <Switch
              id="inStock"
              checked={formData.inStock}
              onCheckedChange={(checked) => setFormData({ ...formData, inStock: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="featured">Featured</Label>
            <Switch
              id="featured"
              checked={formData.featured}
              onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {editingBouquet ? 'Update' : 'Add'} Bouquet
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Bouquet</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this bouquet? This action cannot be undone.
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
