import { Order } from '../types';

export const mockOrders: Order[] = [
  {
    id: 'o1',
    customerName: 'Maria Santos',
    customerContact: '+63 917 123 4567',
    dateNeeded: '2026-02-15',
    bouquetId: 'b1',
    bouquetName: 'Garden Romance',
    totalPrice: 850,
    message: 'Happy Anniversary, my love!',
    createdAt: '2026-02-08T09:30:00Z',
    status: 'pending'
  },
  {
    id: 'o2',
    customerName: 'John Cruz',
    customerContact: '+63 918 234 5678',
    dateNeeded: '2026-02-10',
    bouquetId: 'b3',
    bouquetName: 'Lavender Dreams',
    totalPrice: 950,
    createdAt: '2026-02-07T14:20:00Z',
    status: 'confirmed'
  },
  {
    id: 'o3',
    customerName: 'Isabel Reyes',
    customerContact: '+63 919 345 6789',
    dateNeeded: '2026-02-12',
    customBouquet: {
      flowers: [],
      totalPrice: 780
    },
    totalPrice: 780,
    message: 'Thank you for everything!',
    createdAt: '2026-02-06T11:45:00Z',
    status: 'pending'
  },
  {
    id: 'o4',
    customerName: 'Carlos Mendoza',
    customerContact: '+63 920 456 7890',
    dateNeeded: '2026-02-14',
    bouquetId: 'b5',
    bouquetName: 'Sunset Passion',
    totalPrice: 920,
    message: 'Happy Valentine\'s Day!',
    createdAt: '2026-02-05T16:00:00Z',
    status: 'pending'
  },
  {
    id: 'o5',
    customerName: 'Anna Lopez',
    customerContact: '+63 921 567 8901',
    dateNeeded: '2026-02-09',
    bouquetId: 'b2',
    bouquetName: 'Sunshine Meadow',
    totalPrice: 650,
    createdAt: '2026-02-04T10:15:00Z',
    status: 'completed'
  }
];
