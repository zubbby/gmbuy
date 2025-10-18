import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { Trash2, Plus, Minus, ShoppingBag, ShoppingCart, CreditCard, Truck, Shield, Gift, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cart, loading, updateCartItem, removeFromCart, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { currency } = useCurrency();
  const navigate = useNavigate();
  const [removingItem, setRemovingItem] = useState(null);
  const [updatingQuantity, setUpdatingQuantity] = useState(null);

  // Function to format price with current currency
  const formatPrice = (price) => {
    if (!price || price === null || price === undefined) return '0';

    // Ensure price is a number
    const numericPrice = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(numericPrice)) return '0';

    if (!currency || !currency.rate) {
      // Fallback to original price if currency conversion fails
      return `${currency?.symbol || '₦'}${numericPrice.toLocaleString()}`;
    }

    // Convert price from base currency to target currency
    const convertedPrice = numericPrice / currency.rate;
    return `${currency.symbol}${convertedPrice.toLocaleString()}`;
  };

  // Function to calculate shipping cost
  const calculateShipping = (subtotal) => {
    // Free shipping for orders over ₦50,000 (or equivalent in current currency)
    const freeShippingThreshold = 50000; // ₦50,000 base currency

    if (!currency || !currency.rate) {
      // If no currency conversion available, use base threshold
      return subtotal >= freeShippingThreshold ? 0 : 2500; // ₦2,500 shipping
    }

    // Convert threshold to current currency
    const thresholdInCurrentCurrency = freeShippingThreshold / currency.rate;
    const shippingCost = subtotal >= thresholdInCurrentCurrency ? 0 : (2500 / currency.rate);

    return shippingCost;
  };

  // Function to calculate total
  const calculateTotal = (subtotal) => {
    const shipping = calculateShipping(subtotal);
    return subtotal + shipping;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-12 border border-gray-100">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <ShoppingBag className="text-indigo-600" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Please Login</h2>
              <p className="text-gray-600 mb-8 text-lg">You need to be logged in to view your cart and manage your items</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/login"
                  className="inline-flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Login Now
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-12 border border-gray-100">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <ShoppingBag className="text-orange-600" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
              <p className="text-gray-600 mb-8 text-lg">Start shopping to add amazing products to your cart</p>

              {/* Shopping Suggestions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4">
                  <ShoppingCart className="text-indigo-600 mx-auto mb-2" size={24} />
                  <p className="text-sm font-medium text-gray-700">Browse Products</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4">
                  <Gift className="text-emerald-600 mx-auto mb-2" size={24} />
                  <p className="text-sm font-medium text-gray-700">Special Offers</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4">
                  <Truck className="text-purple-600 mx-auto mb-2" size={24} />
                  <p className="text-sm font-medium text-gray-700">Free Delivery</p>
                </div>
              </div>

              <Link
                to="/products"
                className="inline-flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Start Shopping
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;

    setUpdatingQuantity(itemId);
    try {
      await updateCartItem(itemId, newQuantity);
      toast.success('Cart updated successfully!');
    } catch {
      toast.error('Failed to update cart item');
    } finally {
      setUpdatingQuantity(null);
    }
  };

  const handleRemoveItem = async (itemId) => {
    setRemovingItem(itemId);
    try {
      await removeFromCart(itemId);
      toast.success('Item removed from cart');
    } catch {
      toast.error('Failed to remove item');
    } finally {
      setRemovingItem(null);
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your entire cart? This action cannot be undone.')) {
      try {
        await clearCart();
        toast.success('Cart cleared successfully');
      } catch {
        toast.error('Failed to clear cart');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&h=400&fit=crop')] bg-cover bg-center opacity-10"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
              Shopping Cart
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-6">
              Review your items and proceed to checkout
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <ShoppingCart className="text-white" size={16} />
                <span className="font-semibold">{cart.total_items} items</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <CreditCard className="text-white" size={16} />
                <span className="font-semibold">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Header Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Cart Items ({cart.total_items})</h2>
              <p className="text-gray-600">Review and manage your selected products</p>
            </div>
            <button
              onClick={handleClearCart}
              className="inline-flex items-center bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              <Trash2 className="mr-2" size={16} />
              Clear Cart
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cart.items.map((item) => (
                <div key={item.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Product Image */}
                      <div className="relative w-full sm:w-32 h-48 sm:h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                        {item.product.primary_image ? (
                          <img
                            src={item.product.primary_image}
                            alt={item.product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag className="text-gray-400" size={32} />
                          </div>
                        )}

                        {/* Stock Indicator */}
                        {item.product.stock <= 5 && item.product.stock > 0 && (
                          <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                            Only {item.product.stock} left
                          </div>
                        )}

                        {item.product.stock === 0 && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-semibold">Out of Stock</span>
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <Link
                          to={`/products/${item.product.slug}`}
                          className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition-colors duration-200 mb-2 block group-hover:text-indigo-600"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-gray-500 mb-3">{item.product.category_name}</p>

                        {/* Price */}
                        <div className="flex items-center space-x-3 mb-4">
                          <span className="text-2xl font-bold text-indigo-600">
                            {formatPrice(item.product.final_price)}
                          </span>
                          {item.product.original_price && item.product.original_price !== item.product.final_price && (
                            <span className="text-lg text-gray-400 line-through">
                              {formatPrice(item.product.original_price)}
                            </span>
                          )}
                        </div>

                        {/* Availability Status */}
                        <div className="flex items-center space-x-2 mb-4">
                          {item.product.stock > 0 ? (
                            <div className="flex items-center space-x-2 text-green-600">
                              <CheckCircle size={16} />
                              <span className="text-sm font-medium">In Stock</span>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-2 text-red-600">
                              <AlertCircle size={16} />
                              <span className="text-sm font-medium">Out of Stock</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Quantity Controls & Actions */}
                      <div className="flex flex-col justify-between items-end">
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="flex items-center bg-gray-50 rounded-xl p-1">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={updatingQuantity === item.id || item.quantity <= 1}
                              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="px-4 py-2 text-lg font-semibold min-w-[3rem] text-center">
                              {updatingQuantity === item.id ? (
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600 mx-auto"></div>
                              ) : (
                                item.quantity
                              )}
                            </span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              disabled={updatingQuantity === item.id || item.quantity >= item.product.stock}
                              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>

                        {/* Subtotal */}
                        <div className="text-right mb-4">
                          <p className="text-sm text-gray-500 mb-1">Subtotal</p>
                          <p className="text-lg font-bold text-gray-900">
                            {formatPrice(item.product.final_price * item.quantity)}
                          </p>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          disabled={removingItem === item.id}
                          className="inline-flex items-center bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {removingItem === item.id ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600 mr-2"></div>
                          ) : (
                            <Trash2 className="mr-2" size={16} />
                          )}
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <ShoppingCart className="mr-3 text-indigo-600" size={24} />
                  Order Summary
                </h2>

                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Items ({cart.total_items})</span>
                    <span>{formatPrice(cart.subtotal)}</span>
                  </div>

                  {/* Shipping */}
                  <div className="flex justify-between text-gray-600">
                    <span className="flex items-center">
                      <Truck className="mr-2" size={16} />
                      Shipping
                    </span>
                    {calculateShipping(cart.subtotal) === 0 ? (
                      <span className="text-green-600 font-medium">FREE</span>
                    ) : (
                      <span>{formatPrice(calculateShipping(cart.subtotal))}</span>
                    )}
                  </div>

                  {/* Tax */}
                  <div className="flex justify-between text-gray-600">
                    <span className="flex items-center">
                      <Shield className="mr-2" size={16} />
                      Tax
                    </span>
                    <span>Included</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 mb-6"></div>

                {/* Total */}
                <div className="flex justify-between text-2xl font-bold text-gray-900 mb-8">
                  <span>Total</span>
                  <span className="text-indigo-600">{formatPrice(calculateTotal(cart.subtotal))}</span>
                </div>

                {/* Security Badge */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                  <div className="flex items-center text-green-800">
                    <Shield className="mr-3" size={20} />
                    <div>
                      <p className="font-semibold text-sm">Secure Checkout</p>
                      <p className="text-xs text-green-600">SSL encrypted & protected</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-4 flex items-center justify-center"
                >
                  <CreditCard className="mr-2" size={20} />
                  Proceed to Checkout
                </button>

                <Link
                  to="/products"
                  className="block text-center text-indigo-600 hover:text-indigo-700 font-semibold py-3 px-6 rounded-xl border-2 border-indigo-200 hover:border-indigo-300 transition-all duration-300"
                >
                  Continue Shopping
                </Link>

                {/* Additional Info */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="text-xs text-gray-500 space-y-2">
                    <p className="flex items-center">
                      <Truck className="mr-2" size={12} />
                      Free shipping on orders over {formatPrice(50000)}
                    </p>
                    <p className="flex items-center">
                      <Shield className="mr-2" size={12} />
                      30-day return policy
                    </p>
                    <p className="flex items-center">
                      <CheckCircle className="mr-2" size={12} />
                      100% secure payments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart;
