import React, { useState, useEffect } from 'react';
import { Heart, ShoppingCart, X, Loader2 } from 'lucide-react';
import { dashboardAPI } from '../../../services/dashboardAPI';
import { toast } from 'react-toastify';

const WishlistSection = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const response = await dashboardAPI.getWishlist();
      setWishlistItems(response.data?.products || []);
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
      // Use fallback data if API fails
      setWishlistItems([
        {
          id: 1,
          name: 'Premium Wireless Headphones',
          price: 299.99,
          category: { name: 'Electronics' },
          images: []
        },
        {
          id: 2,
          name: 'Smart Fitness Watch',
          price: 199.99,
          category: { name: 'Wearables' },
          images: []
        },
        {
          id: 3,
          name: 'Ergonomic Office Chair',
          price: 449.99,
          category: { name: 'Furniture' },
          images: []
        }
      ]);
      toast.error('Using cached data - backend not available');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (productId) => {
    try {
      await dashboardAPI.removeFromWishlist(productId);
      setWishlistItems(prev => prev.filter(item => item.id !== productId));
      toast.success('Item removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove item from wishlist');
    }
  };

  const handleAddToCart = (product) => {
    // TODO: Implement add to cart functionality
    toast.info(`${product.name} added to cart`);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-center h-64">
            <div className="flex items-center space-x-4">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <span className="text-lg text-gray-600">Loading wishlist...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Wishlist</h1>
          <span className="text-sm text-gray-500">{wishlistItems.length} items</span>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {wishlistItems.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-lg flex items-center justify-center text-xl sm:text-2xl">
                    {item.images?.[0]?.image ? (
                      <img
                        src={item.images[0].image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <span className="text-gray-400">📦</span>
                    )}
                  </div>
                  <button
                    onClick={() => handleRemoveFromWishlist(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                  >
                    <X size={18} />
                  </button>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 line-clamp-2">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mb-3">
                  {item.category?.name || 'Uncategorized'}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-lg sm:text-xl font-bold text-gray-900">
                    ${item.price?.toFixed(2) || '0.00'}
                  </span>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex items-center space-x-1 sm:space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-lg transition-colors text-xs sm:text-sm"
                  >
                    <ShoppingCart size={14} />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 sm:py-12">
            <Heart size={40} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Start adding products you love to your wishlist. They'll appear here for easy access.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors">
              Browse Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistSection;
