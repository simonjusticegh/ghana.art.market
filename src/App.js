import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './store/store';

import Header from './components/Header';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import CheckoutPage from './pages/CheckoutPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import CustomerDashboard from './pages/CustomerDashboard';
import ContactPage from './pages/ContactPage';
import BecomeMemberPage from './pages/BecomeMemberPage';

import VendorLayout from './pages/vendor/VendorLayout';
import VendorDashboard from './pages/vendor/VendorDashboard';
import VendorProducts from './pages/vendor/VendorProducts';
import VendorOrders from './pages/vendor/VendorOrders';
import VendorEarnings from './pages/vendor/VendorEarnings';
import VendorProfile from './pages/vendor/VendorProfile';

import AdminLayout from './components/admin/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductsList from './pages/admin/ProductsList';
import ProductForm from './pages/admin/ProductForm';
import ArtisanManagement from './pages/admin/ArtisanManagement';
import CategoriesManagement from './pages/admin/CategoriesManagement';
import SiteSettings from './pages/admin/SiteSettings';

import CustomersList from './pages/admin/crm/CustomersList';
import CustomerDetail from './pages/admin/crm/CustomerDetail';
import FeedbackManagement from './pages/admin/crm/FeedbackManagement';

import FinanceDashboard from './pages/admin/finance/FinanceDashboard';
import SalesReport from './pages/admin/finance/SalesReport';
import Invoices from './pages/admin/finance/Invoices';

import OrdersList from './pages/admin/orders/OrdersList';
import OrderDetail from './pages/admin/orders/OrderDetail';
import DeliveryManagement from './pages/admin/orders/DeliveryManagement';
import InventoryManagement from './pages/admin/orders/InventoryManagement';

import SupplierManagement from './pages/admin/supply/SupplierManagement';
import DistributionTracking from './pages/admin/supply/DistributionTracking';
import PartnerManagement from './pages/admin/supply/PartnerManagement';

const W = ({ children }) => (
  <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>{children}</div>
);

export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Vendor portal */}
          <Route path="/vendor" element={<VendorLayout />}>
            <Route path="dashboard" element={<VendorDashboard />} />
            <Route path="products"  element={<VendorProducts />} />
            <Route path="orders"    element={<VendorOrders />} />
            <Route path="earnings"  element={<VendorEarnings />} />
            <Route path="profile"   element={<VendorProfile />} />
          </Route>

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<ProductsList />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="products/edit/:id" element={<ProductForm />} />
            <Route path="categories" element={<CategoriesManagement />} />
            <Route path="artisans" element={<ArtisanManagement />} />
            <Route path="settings" element={<SiteSettings />} />
            <Route path="crm/customers" element={<CustomersList />} />
            <Route path="crm/customers/:id" element={<CustomerDetail />} />
            <Route path="crm/feedback" element={<FeedbackManagement />} />
            <Route path="finance" element={<FinanceDashboard />} />
            <Route path="finance/sales" element={<SalesReport />} />
            <Route path="finance/invoices" element={<Invoices />} />
            <Route path="orders" element={<OrdersList />} />
            <Route path="orders/:id" element={<OrderDetail />} />
            <Route path="orders/delivery" element={<DeliveryManagement />} />
            <Route path="orders/inventory" element={<InventoryManagement />} />
            <Route path="supply/suppliers" element={<SupplierManagement />} />
            <Route path="supply/distribution" element={<DistributionTracking />} />
            <Route path="supply/partners" element={<PartnerManagement />} />
          </Route>

          <Route path="/*" element={
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fff' }}>
              <Header />
              <main style={{ flex: 1 }}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/product/:id" element={<W><ProductPage /></W>} />
                  <Route path="/cart" element={<W><CartPage /></W>} />
                  <Route path="/checkout" element={<W><CheckoutPage /></W>} />
                  <Route path="/track-order" element={<W><OrderTrackingPage /></W>} />
                  <Route path="/track-order/:id" element={<W><OrderTrackingPage /></W>} />
                  <Route path="/dashboard" element={<W><CustomerDashboard /></W>} />
                  <Route path="/contact" element={<W><ContactPage /></W>} />
                  <Route path="/become-a-member" element={<W><BecomeMemberPage /></W>} />
                  <Route path="/login" element={<W><LoginPage /></W>} />
                  <Route path="/register" element={<W><RegisterPage /></W>} />
                  <Route path="/profile" element={<W><ProfilePage /></W>} />
                </Routes>
              </main>
              <Footer />
            </div>
          } />
        </Routes>
      </Router>
    </Provider>
  );
}
