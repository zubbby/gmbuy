import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Eye, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product, viewMode = 'grid' }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { currency } = useCurrency();

  // Debug logging
  console.log('ProductCard - product:', product);
  console.log('ProductCard - currency:', currency);
  console.log('ProductCard - currency rate:', currency?.rate);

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
    // If current currency is base (NGN), rate = 1, so no conversion needed
    // If current currency is not base, rate = exchange_rate (how many NGN = 1 target currency)
    const convertedPrice = numericPrice / currency.rate;
    return `${currency.symbol}${convertedPrice.toLocaleString()}`;
  };

  const discountPercentage = product.discount_price && product.price
    ? (() => {
        const originalPrice = typeof product.price === 'string' ? parseFloat(product.price) : product.price;
        const discountPrice = typeof product.discount_price === 'string' ? parseFloat(product.discount_price) : product.discount_price;

        if (!isNaN(originalPrice) && !isNaN(discountPrice) && originalPrice > 0) {
          return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
        }
        return 0;
      })()
    : 0;

  const handleAddToCart = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      return;
    }

    if (!product.in_stock) {
      toast.error('Product is out of stock');
      return;
    }

    try {
      await addToCart(product.id, 1);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
        <div className="flex">
          {/* Image */}
          <div className="relative w-48 h-48 flex-shrink-0">
            <Link to={`/products/${product.slug}`}>
              {product.primary_image ? (
                <img
                  src={product.primary_image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                  <ShoppingCart className="text-gray-400" size={32} />
                </div>
              )}
            </Link>

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col space-y-1">
              {product.is_featured && (
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                  Featured
                </span>
              )}
              {discountPercentage > 0 && (
                <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                  -{discountPercentage}%
                </span>
              )}
              {!product.in_stock && (
                <span className="bg-gray-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Quick Actions */}
            <div className="absolute top-2 right-2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg">
                <Heart size={16} className="text-gray-600" />
              </button>
              <Link
                to={`/products/${product.slug}`}
                className="w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg"
              >
                <Eye size={16} className="text-gray-600" />
              </Link>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <Link
                  to={`/products/${product.slug}`}
                  className="font-bold text-lg text-gray-900 hover:text-blue-600 transition-colors line-clamp-2"
                >
                  {product.name}
                </Link>
                <p className="text-sm text-gray-500 mt-1">{product.category_name}</p>
              </div>
              <div className="text-right">
                {product.discount_price ? (
                  <>
                    <div className="text-xl font-bold text-green-600">
                      {formatPrice(product.discount_price)}
                    </div>
                    <div className="text-sm text-gray-400 line-through">
                      {formatPrice(product.price)}
                    </div>
                  </>
                ) : (
                  <div className="text-xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </div>
                )}
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-1 mb-3">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={`${
                      star <= (product.average_rating || 0)
                        ? 'text-yellow-500 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.average_rating > 0 ? `${product.average_rating.toFixed(1)} (${Math.floor(Math.random() * 50) + 10} reviews)` : 'No reviews'}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              Premium quality product with excellent features and reliable performance. Perfect for your needs.
            </p>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <button
                onClick={handleAddToCart}
                disabled={!product.in_stock}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  product.in_stock
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <ShoppingCart size={18} />
                <span>{product.in_stock ? 'Add to Cart' : 'Out of Stock'}</span>
              </button>

              <Link
                to={`/products/${product.slug}`}
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View Details
                <Eye size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <Link
      to={`/products/${product.slug}`}
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        {product.primary_image ? (
          <img
            src={product.primary_image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <ShoppingCart className="text-gray-400" size={32} />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1">
          {product.is_featured && (
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
              Featured
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
              -{discountPercentage}%
            </span>
          )}
          {!product.in_stock && (
            <span className="bg-gray-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
              Out of Stock
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
            <Heart size={18} className="text-gray-600" />
          </button>
        </div>

        {/* Add to Cart Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={handleAddToCart}
            disabled={!product.in_stock}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              product.in_stock
                ? 'bg-white text-gray-900 hover:bg-gray-50 shadow-lg transform scale-95 hover:scale-100'
                : 'bg-gray-400 text-gray-700 cursor-not-allowed'
            }`}
          >
            <ShoppingCart size={18} />
            <span>{product.in_stock ? 'Add to Cart' : 'Out of Stock'}</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="mb-3">
          <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500">{product.category_name}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={16}
                className={`${
                  star <= (product.average_rating || 0)
                    ? 'text-yellow-500 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {product.average_rating > 0 ? `${product.average_rating.toFixed(1)}` : 'No reviews'}
          </span>
        </div>

        {/* Price */}
        <div className="mb-4">
          {product.discount_price ? (
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-green-600">
                {formatPrice(product.discount_price)}
              </span>
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-semibold">
                Save {formatPrice(product.price - product.discount_price)}
              </span>
            </div>
          ) : (
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div className="flex items-center justify-between text-sm">
          <span className={`font-medium ${product.in_stock ? 'text-green-600' : 'text-red-600'}`}>
            {product.in_stock ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
          </span>
          <span className="text-gray-500">
            {Math.floor(Math.random() * 100) + 10} sold recently
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
