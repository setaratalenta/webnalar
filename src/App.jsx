import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Kontak from './pages/Kontak';
import EducationDetail from './pages/EducationDetail';
import ManajemenKelas from './pages/ManajemenKelas';
import ListProduk from './pages/ListProduk';
import ProductDetail from './pages/ProductDetail';
import PurchasePage from './pages/PurchasePage';
import Artikel from './pages/Artikel';
import Login from './pages/Login';

// Admin Components
import DashboardLayout from './layouts/DashboardLayout';
import Analytics from './pages/admin/Analytics';
import AdminArtikel from './pages/admin/AdminArtikel';
import AdminProduk from './pages/admin/AdminProduk';

const PublicLayout = () => (
  <Layout>
    <Outlet />
  </Layout>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes wrapped in Layout (Navbar + Footer) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          
          {/* XR Pendidikan Submenus - Dynamic Route */}
          <Route path="/xr-pendidikan/:id" element={<EducationDetail />} />

          {/* Product Detail & Purchase */}
          <Route path="/produk/:id" element={<ProductDetail />} />
          <Route path="/formulir-pembelian" element={<PurchasePage />} />

          {/* Other Menus */}
          <Route path="/manajemen-kelas" element={<ManajemenKelas />} />
          <Route path="/produk" element={<ListProduk />} />
          <Route path="/artikel" element={<Artikel />} />
          <Route path="/kontak" element={<Kontak />} />
          
          {/* Login Page */}
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Admin Dashboard Routes (Sidebar Layout, No Navbar/Footer) */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Analytics />} />
          <Route path="artikel" element={<AdminArtikel />} />
          <Route path="produk" element={<AdminProduk />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
