import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';
import { Clock, Gift, Percent, ShoppingCart, ArrowRight, Flame, Timer } from 'lucide-react';

const Deals = () => {
  const [deals, setDeals] = useState([]);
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
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    try {
      setLoading(true);
      // For now, we'll use the existing flash sales API
      // In a real implementation, you might want a dedicated deals API
      const response = await fetch('/api/shop/flash-sales/');
      if (response.ok) {
        const data = await response.json();
        setDeals(data);
      } else {
        // Fallback: Show sample deals if API doesn't exist yet
        setDeals([
          {
            id: 1,
            title: "Summer Sale",
            description: "Up to 50% off on selected items",
            discount_percentage: 50,
            start_time: new Date().toISOString(),
            end_time: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
            is_active: true,
            products: [
              {
                id: 1,
                name: "Premium Wireless Headphones",
                slug: "premium-wireless-headphones",
                primary_image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
                final_price: 15000,
                original_price: 25000,
                discount_price: 15000,
                category_name: "Electronics"
              },
              {
                id: 2,
                name: "Smart Fitness Watch",
                slug: "smart-fitness-watch",
                primary_image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
                final_price: 25000,
                original_price: 40000,
                discount_price: 25000,
                category_name: "Electronics"
              }
            ]
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching deals:', error);
      // Fallback deals
      setDeals([
        {
          id: 1,
          title: "Summer Sale",
          description: "Up to 50% off on selected items",
          discount_percentage: 50,
          start_time: new Date().toISOString(),
          end_time: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          is_active: true,
          products: [
            {
              id: 1,
              name: "Premium Wireless Headphones",
              slug: "premium-wireless-headphones",
              primary_image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
              final_price: 15000,
              original_price: 25000,
              discount_price: 15000,
              category_name: "Electronics"
            },
            {
              id: 2,
              name: "Smart Fitness Watch",
              slug: "smart-fitness-watch",
              primary_image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
              final_price: 25000,
              original_price: 40000,
              discount_price: 25000,
              category_name: "Electronics"
            }
          ]
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const calculateTimeLeft = (endTime) => {
    const difference = new Date(endTime) - new Date();
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading deals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-900 via-orange-900 to-yellow-900 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920&h=400&fit=crop')] bg-cover bg-center opacity-10"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-red-200 bg-clip-text text-transparent">
              🔥 Today's Deals
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-6">
              Limited-time offers on amazing products. Don't miss out on these incredible savings!
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Flame className="text-orange-300" size={16} />
                <span className="font-semibold">Hot Deals</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Timer className="text-yellow-300" size={16} />
                <span className="font-semibold">Limited Time</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deals Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {deals.length === 0 ? (
            <div className="text-center py-16">
              <Gift className="mx-auto text-gray-400 mb-4" size={64} />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">No Deals Available</h2>
              <p className="text-gray-600 mb-8">Check back later for amazing deals and discounts!</p>
              <Link
                to="/products"
                className="inline-flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Browse Products
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          ) : (
            <div className="space-y-12">
              {deals.map((deal) => {
                const timeLeft = calculateTimeLeft(deal.end_time);

                return (
                  <div key={deal.id} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    {/* Deal Header */}
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div>
                          <h2 className="text-2xl font-bold mb-2">{deal.title}</h2>
                          <p className="text-red-100">{deal.description}</p>
                        </div>

                        {/* Countdown Timer */}
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                          <div className="flex items-center space-x-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold">{timeLeft.days}</div>
                              <div className="text-xs text-red-100">Days</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold">{timeLeft.hours}</div>
                              <div className="text-xs text-red-100">Hours</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold">{timeLeft.minutes}</div>
                              <div className="text-xs text-red-100">Minutes</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold">{timeLeft.seconds}</div>
                              <div className="text-xs text-red-100">Seconds</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Deal Products */}
                    <div className="p-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {deal.products?.map((product) => (
                          <div key={product.id} className="group bg-gray-50 rounded-xl p-4 hover:shadow-lg transition-all duration-300">
                            <div className="relative mb-4">
                              <img
                                src={product.primary_image}
                                alt={product.name}
                                className="w-full h-32 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                                {deal.discount_percentage}% OFF
                              </div>
                            </div>

                            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                              {product.name}
                            </h3>
                            <p className="text-sm text-gray-500 mb-3">{product.category_name}</p>

                            <div className="flex items-center space-x-2 mb-4">
                              <span className="text-lg font-bold text-red-600">
                                {formatPrice(product.final_price)}
                              </span>
                              {product.original_price && product.original_price !== product.final_price && (
                                <span className="text-sm text-gray-400 line-through">
                                  {formatPrice(product.original_price)}
                                </span>
                              )}
                            </div>

                            <Link
                              to={`/products/${product.slug}`}
                              className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center"
                            >
                              <ShoppingCart className="mr-2" size={16} />
                              View Deal
                            </Link>
                          </div>
                        )) || (
                          // Fallback products if no products in deal
                          <>
                            <div className="bg-gray-50 rounded-xl p-4">
                              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                                <Gift className="text-gray-400" size={32} />
                              </div>
                              <h3 className="font-semibold text-gray-900 mb-2">Amazing Deal 1</h3>
                              <p className="text-sm text-gray-500 mb-3">Electronics</p>
                              <div className="text-lg font-bold text-red-600 mb-4">₦15,000</div>
                              <button className="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-lg font-medium">
                                Coming Soon
                              </button>
                            </div>
                            <div className="bg-gray-50 rounded-xl p-4">
                              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                                <Gift className="text-gray-400" size={32} />
                              </div>
                              <h3 className="font-semibold text-gray-900 mb-2">Amazing Deal 2</h3>
                              <p className="text-sm text-gray-500 mb-3">Fashion</p>
                              <div className="text-lg font-bold text-red-600 mb-4">₦8,500</div>
                              <button className="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-lg font-medium">
                                Coming Soon
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-2xl p-8 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Don't Miss Out!</h2>
              <p className="text-lg mb-6 text-indigo-100">
                Subscribe to our newsletter to be the first to know about new deals and exclusive offers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
                <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Deals;
