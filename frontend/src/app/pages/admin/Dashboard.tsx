import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, ShoppingBag, Package, AlertTriangle } from 'lucide-react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { Bouquet, Order } from '../../../types';
import { mockBouquets } from '../../../data/mockBouquets';
import { mockOrders } from '../../../data/mockOrders';
import { StatCards } from '../../components/admin/StatCards';
import { Card } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { formatPrice } from '../../../utils/priceCalc';
import { formatDateTime, formatDate } from '../../../utils/format';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const [bouquets] = useLocalStorage<Bouquet[]>('bouquets', mockBouquets);
  const [orders] = useLocalStorage<Order[]>('orders', mockOrders);

  useEffect(() => {
    document.title = 'Dashboard - Admin';
  }, []);

  // Calculate stats
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);
    const totalOrders = orders.length;
    const totalBouquets = bouquets.length;
    const outOfStock = bouquets.filter((b) => !b.inStock).length;

    return [
      {
        label: 'Total Revenue',
        value: formatPrice(totalRevenue),
        icon: DollarSign,
        trend: { value: '+12.5%', positive: true }
      },
      {
        label: 'Total Orders',
        value: totalOrders,
        icon: ShoppingBag,
        trend: { value: '+8.2%', positive: true }
      },
      {
        label: 'Total Bouquets',
        value: totalBouquets,
        icon: Package
      },
      {
        label: 'Out of Stock',
        value: outOfStock,
        icon: AlertTriangle,
        trend: outOfStock > 0 ? { value: 'Action needed', positive: false } : undefined
      }
    ];
  }, [bouquets, orders]);

  // Recent orders
  const recentOrders = useMemo(() => orders.slice(0, 5), [orders]);

  // Out of stock bouquets
  const outOfStockBouquets = useMemo(() => bouquets.filter((b) => !b.inStock), [bouquets]);

  // Sales chart data (mock - last 7 days)
  const [chartPeriod, setChartPeriod] = React.useState<'7d' | '30d' | '90d' | 'all'>('7d');
  
  const salesData = useMemo(() => {
    const days = chartPeriod === '7d' ? 7 : chartPeriod === '30d' ? 30 : chartPeriod === '90d' ? 90 : 365;
    const data = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      // Mock revenue data
      const revenue = Math.floor(Math.random() * 5000) + 2000;
      data.push({ date: dateStr, revenue });
    }
    
    return data;
  }, [chartPeriod]);

  // Quick insights
  const mostExpensive = useMemo(
    () => bouquets.reduce((max, b) => (b.price > max.price ? b : max), bouquets[0]),
    [bouquets]
  );
  
  const mostAffordable = useMemo(
    () => bouquets.reduce((min, b) => (b.price < min.price ? b : min), bouquets[0]),
    [bouquets]
  );
  
  const stockRate = useMemo(
    () => ((bouquets.filter((b) => b.inStock).length / bouquets.length) * 100).toFixed(1),
    [bouquets]
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-medium mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stat Cards */}
      <StatCards stats={stats} />

      {/* Charts & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-medium">Sales Analytics</h2>
            <Tabs value={chartPeriod} onValueChange={(v) => setChartPeriod(v as any)}>
              <TabsList>
                <TabsTrigger value="7d">7D</TabsTrigger>
                <TabsTrigger value="30d">30D</TabsTrigger>
                <TabsTrigger value="90d">90D</TabsTrigger>
                <TabsTrigger value="all">All</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#999" />
              <YAxis tick={{ fontSize: 12 }} stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
                formatter={(value: number) => formatPrice(value)}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#111"
                strokeWidth={2}
                dot={{ fill: '#111', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Quick Insights */}
        <Card className="p-6">
          <h2 className="text-xl font-medium mb-6">Quick Insights</h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">Most Expensive</p>
              <p className="font-medium">{mostExpensive.name}</p>
              <p className="text-sm text-gray-900">{formatPrice(mostExpensive.price)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Most Affordable</p>
              <p className="font-medium">{mostAffordable.name}</p>
              <p className="text-sm text-gray-900">{formatPrice(mostAffordable.price)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Stock Availability</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${stockRate}%` }}
                  />
                </div>
                <span className="text-sm font-medium">{stockRate}%</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Orders & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-medium">Recent Orders</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/orders">View All</Link>
            </Button>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-start justify-between pb-4 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{order.customerName}</p>
                  <p className="text-sm text-gray-600">
                    {order.bouquetName || 'Custom Bouquet'} • {formatDate(order.dateNeeded)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatPrice(order.totalPrice)}</p>
                  <Badge variant={order.status === 'completed' ? 'default' : 'secondary'} className="mt-1">
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Low Stock Alert */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-medium flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Out of Stock
            </h2>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/bouquets">Manage</Link>
            </Button>
          </div>
          {outOfStockBouquets.length === 0 ? (
            <p className="text-gray-600">All bouquets are in stock! 🎉</p>
          ) : (
            <div className="space-y-3">
              {outOfStockBouquets.slice(0, 5).map((bouquet) => (
                <div key={bouquet.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <img src={bouquet.image} alt={bouquet.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{bouquet.name}</p>
                    <p className="text-xs text-gray-600">{formatPrice(bouquet.price)}</p>
                  </div>
                  <Badge variant="destructive">Out</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
