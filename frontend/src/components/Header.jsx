import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  LogOut,
  MapPin,
  Heart,
  Phone,
  Truck,
  Shield,
  Star,
  ChevronDown,
  Gift
} from 'lucide-react';
import { CONFIG } from '../config';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const { currency, currencies, updateCurrency, loading: currencyLoading } = useCurrency();

  // Debug logging
  console.log('Header - currencies:', currencies);
  console.log('Header - currencies length:', Array.isArray(currencies) ? currencies.length : 'not array');
  console.log('Header - currency:', currency);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleCurrencySelect = (selectedCurrency) => {
    updateCurrency(selectedCurrency);
    setIsCurrencyDropdownOpen(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      {/* Promotional Banner */}
      <div className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 text-white py-2">
        <div className="container mx-auto px-4 flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <Truck size={16} />
            <span>Free delivery on orders over $50</span>
          </div>
          <div className="hidden sm:flex items-center space-x-2">
            <Shield size={16} />
            <span>Secure payment</span>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <Gift size={16} />
            <span>Special offers daily</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white">
        <div className="container mx-auto px-4">
          {/* Allow wrapping so header items stack on narrow viewports */}
          <div className="flex items-center justify-between py-4 flex-wrap">
            {/* Logo Section */}
            <div className="flex items-center space-x-4 flex-shrink-0">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-16 h-14 ">
                  <img
                    src={CONFIG.LOGO_PATH}
                    alt={`${CONFIG.SITE_NAME} Logo`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      // Fallback to the original SVG if image fails to load
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div style={{ display: 'none' }}>
                    <svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                      <defs>
                        <linearGradient id="cartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#6B7280" stopOpacity="1" />
                          <stop offset="100%" stopColor="#4B5563" stopOpacity="1" />
                        </linearGradient>
                        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                          <feDropShadow dx="1" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.1"/>
                        </filter>
                      </defs>
                      <g transform="translate(4, 4)">
                        <circle cx="20" cy="20" r="18" fill="url(#cartGradient)" stroke="#374151" strokeWidth="1" filter="url(#shadow)"/>
                        <path d="M 5 12.5 Q 2.5 10 5 7.5" stroke="#374151" strokeWidth="1.5" fill="none"/>
                        <line x1="5" y1="12.5" x2="17.5" y2="12.5" stroke="#374151" strokeWidth="1.5"/>
                        <circle cx="12.5" cy="35" r="4" fill="#374151"/>
                        <circle cx="27.5" cy="35" r="4" fill="#374151"/>
                        <circle cx="12.5" cy="35" r="3" fill="#6B7280"/>
                        <circle cx="27.5" cy="35" r="3" fill="#6B7280"/>
                        <g transform="translate(12.5, 12.5)">
                          <path d="M 5 12.5 L 5 2.5 L 7.5 7.5 L 10 2.5 L 10 12.5" stroke="#9CA3AF" strokeWidth="1" fill="none"/>
                          <path d="M 11 12.5 L 11 2.5 L 13.5 7.5 L 16 2.5 L 16 12.5" stroke="#9CA3AF" strokeWidth="1" fill="none"/>
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {CONFIG.SITE_NAME}
                  </h1>
                  <p className="text-xs text-gray-400">{CONFIG.COMPANY_EMAIL} | {CONFIG.COMPANY_ADDRESS}</p>
                </div>
              </Link>
            </div>

            {/* Search Bar - responsive: becomes full-width on small screens and sits under the logo */}
            <form
              onSubmit={handleSearch}
              className="order-3 w-full lg:order-2 lg:flex-1 lg:max-w-2xl lg:mx-8 mx-0 mt-3 lg:mt-0"
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search for products, brands and more..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-12 pr-20 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 text-gray-900 placeholder-gray-500 bg-gray-50"
                />
                <button
                  type="submit"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center bg-gradient-to-r from-gray-700 to-gray-800 text-white px-6 py-2 rounded-r-lg hover:from-gray-800 hover:to-gray-900"
                >
                  <Search size={18} />
                </button>
              </div>
            </form>

            {/* Right Section */}
            <div className="flex items-center space-x-4 order-2 lg:order-3">
            {/* Language/Currency Selector */}
            <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
              {/* Google Translate Widget - Standard implementation */}
              <div id="google_translate_element"></div>

              {/* Custom Currency Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                  className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  disabled={currencyLoading}
                >
                  <span className="font-medium">
                    {currencyLoading ? 'Loading...' : `${currency.symbol} ${currency.code}`}
                  </span>
                  <ChevronDown size={14} />
                </button>

                {/* Currency Dropdown */}
                {isCurrencyDropdownOpen && !currencyLoading && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    {Array.isArray(currencies) && currencies.length > 0 ? (
                      currencies.map((curr) => (
                        <button
                          key={curr.code}
                          onClick={() => handleCurrencySelect(curr)}
                          className={`w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-3 ${
                            currency.code === curr.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                          }`}
                        >
                          <span className="font-medium">{curr.symbol} {curr.code}</span>
                          <span className="text-sm text-gray-500 ml-auto">{curr.name}</span>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-sm text-gray-500">
                        No currencies available
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

              {/* Account Section */}
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors duration-200"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="hidden sm:block">
                      <div className="text-sm font-medium">
                        {user?.first_name || user?.username}
                      </div>
                      <div className="text-xs text-gray-500">Account</div>
                    </div>
                    <ChevronDown size={14} />
                  </button>

                  {/* Enhanced Dropdown */}
                  {isAccountDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="font-medium text-gray-900">
                          {user?.first_name} {user?.last_name}
                        </div>
                        <div className="text-sm text-gray-500">{user?.email}</div>
                      </div>

                      <Link
                        to="/dashboard"
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <User size={18} />
                        <span>My Dashboard</span>
                      </Link>

                      <Link
                        to="/profile"
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <User size={18} />
                        <span>My Profile</span>
                      </Link>

                      <Link
                        to="/orders"
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <ShoppingCart size={18} />
                        <span>My Orders</span>
                      </Link>

                      <Link
                        to="/wishlist"
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <Heart size={18} />
                        <span>My Wishlist</span>
                      </Link>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <Shield size={18} />
                          <span>Admin Panel</span>
                        </Link>
                      )}

                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center space-x-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={18} />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center space-x-2 bg-gradient-to-r from-gray-700 to-gray-800 text-white px-6 py-2 rounded-lg hover:from-gray-800 hover:to-gray-900 transition-all duration-200"
                >
                  <User size={18} />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              )}

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200"
              >
                <ShoppingCart size={24} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold animate-pulse">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Secondary Navigation */}
          <nav className="hidden lg:flex items-center justify-between py-3 border-t border-gray-100">
            <div className="flex items-center space-x-8">
              <Link
                to="/products"
                className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 font-medium transition-colors"
              >
                <Star size={16} />
                <span>All Products</span>
              </Link>

              <div className="relative group">
                <button className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 font-medium transition-colors">
                  <span>Categories</span>
                  <ChevronDown size={14} />
                </button>
                {/* Category Dropdown would go here */}
              </div>

              <Link
                to="/deals"
                className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 font-medium transition-colors"
              >
                <Gift size={16} />
                <span>Today's Deals</span>
              </Link>

              <Link
                to="/new-arrivals"
                className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium transition-colors"
              >
                <Truck size={16} />
                <span>New Arrivals</span>
              </Link>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Phone size={14} />
                <span>Support: {CONFIG.COMPANY_PHONE}</span>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu - Enhanced */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-6">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-16 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Mobile Navigation */}
            <nav className="space-y-4">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-gray-900 font-medium py-2"
              >
                <span>Home</span>
              </Link>

              <Link
                to="/products"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-gray-900 font-medium py-2"
              >
                <span>All Products</span>
              </Link>

              <Link
                to="/categories"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-gray-900 font-medium py-2"
              >
                <span>Categories</span>
              </Link>

              {isAuthenticated && (
                <>  
                  <Link
                    to="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-3 text-gray-700 hover:text-gray-900 font-medium py-2"
                  >
                    <span>My Dashboard</span>
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-3 text-gray-700 hover:text-gray-900 font-medium py-2"
                  >
                    <span>My Orders</span>
                  </Link>
                </>
              )}

              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-gray-900 font-medium py-2"
              >
                <span>About Us</span>
              </Link>

              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-gray-900 font-medium py-2"
              >
                <span>Contact</span>
              </Link>

              {/* Promotional Links */}
              <div className="pt-4 border-t border-gray-200">
                <Link
                  to="/deals"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-3 text-orange-600 hover:text-orange-700 font-medium py-2"
                >
                  <Gift size={16} />
                  <span>Today's Deals</span>
                </Link>

                <Link
                  to="/new-arrivals"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-3 text-green-600 hover:text-green-700 font-medium py-2"
                >
                  <Truck size={16} />
                  <span>New Arrivals</span>
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Click outside to close dropdowns */}
      {(isAccountDropdownOpen || isLocationDropdownOpen || isCurrencyDropdownOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsAccountDropdownOpen(false);
            setIsLocationDropdownOpen(false);
            setIsCurrencyDropdownOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;