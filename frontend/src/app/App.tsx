import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/public/Home';
import { Shop } from './pages/public/Shop';
import { BouquetDetails } from './pages/public/BouquetDetails';
import { CustomizeBouquet } from './pages/public/CustomizeBouquet';
import { Booking } from './pages/public/Booking';
import { About } from './pages/public/About';
import { Dashboard } from './pages/admin/Dashboard';
import { Bouquets } from './pages/admin/Bouquets';
import { Orders } from './pages/admin/Orders';
import { Stock } from './pages/admin/Stock';
import { PublicLayout } from './components/layout/PublicLayout';
import { AdminLayout } from './pages/admin/AdminLayout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/bouquet/:id" element={<BouquetDetails />} />
          <Route path="/customize" element={<CustomizeBouquet />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="bouquets" element={<Bouquets />} />
          <Route path="orders" element={<Orders />} />
          <Route path="stock" element={<Stock />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}