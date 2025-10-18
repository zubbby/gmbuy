import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CONFIG } from './config';
import { CartProvider } from './context/CartContext';

// Import page components
import Dashboard from './pages/Dashboard/Dashboard';
import Products from './pages/Products';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound/NotFound';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import About from './pages/About';
import ProductDetail from './pages/ProductDetail';
import FAQ from './pages/FAQ';
import Deals from './pages/Deals';
import NewArrivals from './pages/NewArrivals';
import ShippingPolicy from './pages/ShippingPolicy';
import ReturnsPolicy from './pages/ReturnsPolicy';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';

// Import dashboard section components
import ProfileSection from './pages/Dashboard/components/ProfileSection';
import OrdersSection from './pages/Dashboard/components/OrdersSection';
import AnalyticsSection from './pages/Dashboard/components/AnalyticsSection';
import WishlistSection from './pages/Dashboard/components/WishlistSection';
import NotificationsSection from './pages/Dashboard/components/NotificationsSection';
import SettingsSection from './pages/Dashboard/components/SettingsSection';
import ActivityFeed from './pages/Dashboard/components/ActivityFeed';
import ShopSection from './pages/Dashboard/components/ShopSection';

import { CurrencyProvider } from './context/CurrencyContext';

function AppContent() {
  const location = useLocation();

  // Check if current route is a dashboard route
  const isDashboardRoute = location.pathname.startsWith('/dashboard');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Show Header/Footer only for non-dashboard routes */}
      {!isDashboardRoute && <Header />}

      <main className="flex-1">
        <Routes>
          {console.log('🔍 Route Debug - Current location:', window.location.pathname)}
          <Route path="/test" element={
            <div className="min-h-screen bg-green-100 flex items-center justify-center">
              <div className="text-center p-8 bg-white rounded-lg shadow-lg">
                <h1 className="text-4xl font-bold text-green-800 mb-4">✅ Test Route Working!</h1>
                <p className="text-gray-600 mb-4">This confirms React Router is functioning correctly.</p>
                <div className="space-y-2 text-sm text-gray-500">
                  <p>Current URL: {window.location.href}</p>
                  <p>Pathname: {window.location.pathname}</p>
                  <p>Timestamp: {new Date().toISOString()}</p>
                </div>
                <a href="/dashboard" className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Test Dashboard Route
                </a>
              </div>
            </div>
          } />
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/new-arrivals" element={<NewArrivals />} />
          <Route path="/shipping" element={<ShippingPolicy />} />
          <Route path="/returns" element={<ReturnsPolicy />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />

          <Route path="/dashboard" element={<Dashboard />}>
            {console.log('🎯 Dashboard route matched')}
            <Route index element={<Navigate to="analytics" replace />} />
            <Route path="profile" element={
              <ErrorBoundary>
                <ProfileSection />
              </ErrorBoundary>
            } />
            <Route path="orders" element={
              <ErrorBoundary>
                <OrdersSection />
              </ErrorBoundary>
            } />
            <Route path="analytics" element={
              <ErrorBoundary>
                <AnalyticsSection />
              </ErrorBoundary>
            } />
            <Route path="wishlist" element={
              <ErrorBoundary>
                <WishlistSection />
              </ErrorBoundary>
            } />
            <Route path="notifications" element={
              <ErrorBoundary>
                <NotificationsSection />
              </ErrorBoundary>
            } />
            <Route path="settings" element={
              <ErrorBoundary>
                <SettingsSection />
              </ErrorBoundary>
            } />
            <Route path="activity" element={
              <ErrorBoundary>
                <ActivityFeed />
              </ErrorBoundary>
            } />
          </Route>

          {/* Protected Routes */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment/:orderId"
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/:orderId"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>

      {/* Show Footer only for non-dashboard routes */}
      {!isDashboardRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <CurrencyProvider>
          <Router>
            <AppContent />
          </Router>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </CurrencyProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App
