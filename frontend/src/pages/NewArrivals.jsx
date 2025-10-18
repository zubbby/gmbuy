import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';
import { ShoppingBag, Star, Truck, Package, ArrowRight, Sparkles, Clock } from 'lucide-react';

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currency } = useCurrency();

  // Function to format price with current currency
  const formatPrice = (price) => {
    if (!price || price === null || price === undefined) return '0';

    const numericPrice = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(numericPrice)) return '0';

    if (!currency || !currency.rate) {
      return `${currency?.symbol || '₦'}${numericPrice.toLocaleString()}`;
    }

    const convertedPrice = numericPrice / currency.rate;
    return `${currency.symbol}${convertedPrice.toLocaleString()}`;
  };

  useEffect(() => {
    fetchNewArrivals();
  }, []);

  const fetchNewArrivals = async () => {
    try {
      setLoading(true);
      // Try to fetch new arrivals (recently created products)
      // For now, we'll use the products API with a filter for recent items
      const response = await fetch('/api/products/?ordering=-created_at&page_size=12');
      if (response.ok) {
        const data = await response.json();
        // Filter for products created in the last 30 days (simulate new arrivals)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const newProducts = data.results.filter(product => {
          const productDate = new Date(product.created_at);
          return productDate >= thirtyDaysAgo;
        });

        setProducts(newProducts.slice(0, 8)); // Show 8 newest products
      } else {
        // Fallback: Show sample new arrivals if API doesn't return expected data
        setProducts([
          {
            id: 1,
            name: "Premium Wireless Earbuds Pro",
            slug: "premium-wireless-earbuds-pro",
            primary_image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
            final_price: 25000,
            original_price: 35000,
            discount_price: 25000,
            category_name: "Electronics",
            created_at: new Date().toISOString(),
            average_rating: 4.8,
            in_stock: true,
            stock: 15
          },
          {
            id: 2,
            name: "Smart Home Security Camera",
            slug: "smart-home-security-camera",
            primary_image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
            final_price: 45000,
            original_price: 60000,
            discount_price: 45000,
            category_name: "Electronics",
            created_at: new Date().toISOString(),
            average_rating: 4.6,
            in_stock: true,
            stock: 8
          },
          {
            id: 3,
            name: "Eco-Friendly Water Bottle",
            slug: "eco-friendly-water-bottle",
            primary_image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
            final_price: 3500,
            original_price: 5000,
            discount_price: 3500,
            category_name: "Home & Garden",
            created_at: new Date().toISOString(),
            average_rating: 4.4,
            in_stock: true,
            stock: 25
          },
          {
            id: 4,
            name: "Professional Camera Lens Kit",
            slug: "professional-camera-lens-kit",
            primary_image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=400&fit=crop",
            final_price: 85000,
            original_price: 120000,
            discount_price: 85000,
            category_name: "Electronics",
            created_at: new Date().toISOString(),
            average_rating: 4.9,
            in_stock: true,
            stock: 3
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching new arrivals:', error);
      // Fallback products
      setProducts([
        {
          id: 1,
          name: "Premium Wireless Earbuds Pro",
          slug: "premium-wireless-earbuds-pro",
          primary_image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
          final_price: 25000,
          original_price: 35000,
          discount_price: 25000,
          category_name: "Electronics",
          created_at: new Date().toISOString(),
          average_rating: 4.8,
          in_stock: true,
          stock: 15
        },
        {
          id: 2,
          name: "Smart Home Security Camera",
          slug: "smart-home-security-camera",
          primary_image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
          final_price: 45000,
          original_price: 60000,
          discount_price: 45000,
          category_name: "Electronics",
          created_at: new Date().toISOString(),
          average_rating: 4.6,
          in_stock: true,
          stock: 8
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading new arrivals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=400&fit=crop')] bg-cover bg-center opacity-10"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent">
              🚀 New Arrivals
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-6">
              Discover the latest products added to our collection. Be the first to get your hands on these amazing new items!
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Sparkles className="text-green-300" size={16} />
                <span className="font-semibold">Fresh Products</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Clock className="text-blue-300" size={16} />
                <span className="font-semibold">Just Added</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {products.length === 0 ? (
            <div className="text-center py-16">
              <Package className="mx-auto text-gray-400 mb-4" size={64} />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">No New Arrivals Yet</h2>
              <p className="text-gray-600 mb-8">Check back soon for the latest products added to our collection!</p>
              <Link
                to="/products"
                className="inline-flex items-center bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Browse All Products
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          ) : (
            <>
              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {products.map((product) => (
                  <div key={product.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                    <div className="relative">
                      <img
                        src={product.primary_image}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />

                      {/* New Badge */}
                      <div className="absolute top-3 left-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-3 py-1 rounded-full font-bold flex items-center">
                        <Sparkles className="mr-1" size={12} />
                        NEW
                      </div>

                      {/* Stock Indicator */}
                      {product.stock <= 5 && product.stock > 0 && (
                        <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          Only {product.stock} left
                        </div>
                      )}

                      {product.stock === 0 && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <span className="text-white font-semibold">Out of Stock</span>
                        </div>
                      )}

                      {/* Discount Badge */}
                      {product.original_price && product.original_price !== product.final_price && (
                        <div className="absolute bottom-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          {Math.round(((product.original_price - product.final_price) / product.original_price) * 100)}% OFF
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors duration-200">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500 mb-3">{product.category_name}</p>

                      {/* Rating */}
                      {product.average_rating > 0 && (
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(product.average_rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">({product.average_rating})</span>
                        </div>
                      )}

                      {/* Price */}
                      <div className="flex items-center space-x-2 mb-4">
                        <span className="text-xl font-bold text-green-600">
                          {formatPrice(product.final_price)}
                        </span>
                        {product.original_price && product.original_price !== product.final_price && (
                          <span className="text-sm text-gray-400 line-through">
                            {formatPrice(product.original_price)}
                          </span>
                        )}
                      </div>

                      {/* Stock Status */}
                      <div className="flex items-center justify-between mb-4">
                        {product.in_stock ? (
                          <span className="text-sm text-green-600 font-medium flex items-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                            In Stock
                          </span>
                        ) : (
                          <span className="text-sm text-red-600 font-medium flex items-center">
                            <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                            Out of Stock
                          </span>
                        )}

                        <span className="text-xs text-gray-500">
                          Added {new Date(product.created_at).toLocaleDateString()}
                        </span>
                      </div>

                      <Link
                        to={`/products/${product.slug}`}
                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center group-hover:scale-105"
                      >
                        View Product
                        <ArrowRight className="ml-2" size={16} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Categories Section */}
              <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Shop by Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: 'Electronics', icon: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop', color: 'from-blue-500 to-indigo-600' },
                    { name: 'Fashion', icon: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&h=200&fit=crop', color: 'from-purple-500 to-pink-600' },
                    { name: 'Home & Garden', icon: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop', color: 'from-green-500 to-emerald-600' },
                    { name: 'Sports', icon: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop', color: 'from-orange-500 to-red-600' }
                  ].map((category, index) => (
                    <Link
                      key={index}
                      to={`/products?category=${category.name.toLowerCase()}`}
                      className="group bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <img src={category.icon} alt={category.name} className="w-8 h-8 rounded-full" />
                      </div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">New items available</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter CTA */}
              <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-2xl p-8 text-center">
                <h2 className="text-3xl font-bold mb-4">Be the First to Know</h2>
                <p className="text-lg mb-6 text-green-100">
                  Subscribe to our newsletter to get notified about new arrivals and exclusive early access to new products.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/30"
                  />
                  <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default NewArrivals;
