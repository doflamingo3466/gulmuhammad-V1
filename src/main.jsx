import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import SiteLayout from './layouts/SiteLayout';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Product from './pages/Product';
import Bag from './pages/Bag';
import Account from './pages/Account';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import About from './pages/About';
import Sale from './pages/Sale';
import Contact from './pages/Contact';
import StorePolicy from './pages/StorePolicy';
import Reviews from './pages/Reviews';
import ShoeCare from './pages/ShoeCare';
import SizeGuide from './pages/SizeGuide';
import Craftsmanship from './pages/Craftsmanship';
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import ProductsAdmin from './admin/ProductsAdmin';
import OrdersAdmin from './admin/OrdersAdmin';
import CustomersAdmin from './admin/CustomersAdmin';
import CouponsAdmin from './admin/CouponsAdmin';
import MessagesAdmin from './admin/MessagesAdmin';
import ReviewsAdmin from './admin/ReviewsAdmin';
import SiteContentAdmin from './admin/SiteContentAdmin';
import './styles/main.css';

// Apply the saved storefront theme before the first paint, including direct admin routes.
if (typeof window !== 'undefined') {
  const savedTheme = localStorage.getItem('gm-theme-mode-v18') || 'system';
  document.documentElement.dataset.theme = savedTheme === 'system' ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : savedTheme;
}
function AdminGuard({ children }) {
    const { adminSession } = useStore();
    return adminSession?.role === 'admin' ? children : <Navigate to="/admin/login" replace/>;
}
function StoreRoutes() {
    return <Routes>
    <Route path="/" element={<SiteLayout><Home /></SiteLayout>}/>
    <Route path="/collections/:department" element={<SiteLayout><Collection /></SiteLayout>}/>
    <Route path="/product/:id" element={<SiteLayout><Product /></SiteLayout>}/>
    <Route path="/bag" element={<SiteLayout><Bag /></SiteLayout>}/>
    <Route path="/account" element={<SiteLayout><Account /></SiteLayout>}/>
    <Route path="/checkout" element={<SiteLayout><Checkout /></SiteLayout>}/>
    <Route path="/order-confirmation/:id" element={<SiteLayout><Confirmation /></SiteLayout>}/>
    <Route path="/about" element={<SiteLayout><About /></SiteLayout>}/>
    <Route path="/sale" element={<SiteLayout><Sale /></SiteLayout>}/>
    <Route path="/contact" element={<SiteLayout><Contact /></SiteLayout>}/>
    <Route path="/delivery" element={<SiteLayout><StorePolicy type="delivery" /></SiteLayout>}/>
    <Route path="/returns" element={<SiteLayout><StorePolicy type="returns" /></SiteLayout>}/>
    <Route path="/policies" element={<SiteLayout><StorePolicy /></SiteLayout>}/>
    <Route path="/reviews" element={<SiteLayout><Reviews /></SiteLayout>}/>
    <Route path="/craft" element={<SiteLayout><Craftsmanship /></SiteLayout>}/>
    <Route path="/journal" element={<SiteLayout><About /></SiteLayout>}/>
    <Route path="/care" element={<SiteLayout><ShoeCare /></SiteLayout>}/>
    <Route path="/size-guide" element={<SiteLayout><SizeGuide /></SiteLayout>}/>

    <Route path="/admin/login" element={<AdminLogin />}/>
    <Route path="/admin" element={<AdminGuard><AdminLayout /></AdminGuard>}>
      <Route index element={<Dashboard />}/>
      <Route path="products" element={<ProductsAdmin />}/>
      <Route path="orders" element={<OrdersAdmin />}/>
      <Route path="customers" element={<CustomersAdmin />}/>
      <Route path="coupons" element={<CouponsAdmin />}/>
      <Route path="messages" element={<MessagesAdmin />}/>
      <Route path="reviews" element={<ReviewsAdmin />}/>
      <Route path="website" element={<SiteContentAdmin />}/>
    </Route>

    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode>
    <StoreProvider>
      <BrowserRouter>
        <StoreRoutes />
      </BrowserRouter>
    </StoreProvider>
  </React.StrictMode>);
