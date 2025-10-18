import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, categoryAPI, flashSaleAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { ChevronRight, Package, Truck, ShieldCheck, Headphones } from 'lucide-react';
import { CONFIG } from '../config';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [flashSale, setFlashSale] = useState(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const [featuredRes, newRes, categoriesRes] = await Promise.all([
        productAPI.getAll({ featured: true, page_size: 8 }),
        productAPI.getAll({ page_size: 8 }),
        categoryAPI.getAll(),
      ]);

      // Handle different response formats and ensure arrays
      const featuredProducts = Array.isArray(featuredRes.data.results) ? featuredRes.data.results :
                             Array.isArray(featuredRes.data) ? featuredRes.data : [];
      const newProducts = Array.isArray(newRes.data.results) ? newRes.data.results :
                         Array.isArray(newRes.data) ? newRes.data : [];
      const categories = Array.isArray(categoriesRes.data.results) ? categoriesRes.data.results :
                        Array.isArray(categoriesRes.data) ? categoriesRes.data : [];

      setFeaturedProducts(featuredProducts);
      setNewProducts(newProducts);
      setCategories(categories);

      // If no featured products from API, show a message in console
      if (featuredProducts.length === 0) {
        console.log('No featured products found in API response. Make sure products are marked as featured=True in the database.');
      }
    } catch (error) {
      console.error('Error fetching home data:', error);
      // Set empty arrays so the UI doesn't break
      setFeaturedProducts([]);
      setNewProducts([]);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchFlashSale = async () => {
      try {
        // Fetch from API using the API service
        const response = await flashSaleAPI.getActive();
        const sale = response.data;

        if (sale && sale.length > 0 && sale[0].endTime) {
          setFlashSale(sale[0]);
          const endTime = new Date(sale[0].endTime).getTime();
          const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = endTime - now;
            if (distance > 0) {
              setTimeLeft({
                hours: Math.floor(distance / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000),
              });
            } else {
              setFlashSale(null);
              clearInterval(interval);
            }
          }, 1000);
          return () => clearInterval(interval);
        }
      } catch (error) {
        console.error('Error fetching flash sale:', error);
        setFlashSale(null);
      }
    };

    fetchFlashSale();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Welcome to {CONFIG.SITE_NAME}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
                Discover premium quality products at unbeatable prices.
                Your trusted online shopping destination for quality merchandise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/products"
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Shop Now
                  <ChevronRight className="ml-2" size={20} />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 backdrop-blur-sm"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-indigo-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide exceptional shopping experience with premium quality products and outstanding customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Package className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Premium Quality</h3>
              <p className="text-gray-600">Curated selection of high-quality products from trusted brands worldwide</p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Truck className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Fast Delivery</h3>
              <p className="text-gray-600">Lightning-fast shipping with real-time tracking and secure packaging</p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <ShieldCheck className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Secure Shopping</h3>
              <p className="text-gray-600">100% secure payment processing with multiple payment options</p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Headphones className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">24/7 Support</h3>
              <p className="text-gray-600">Expert customer support available round the clock for all your needs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Deals Section */}
      {flashSale ? (
        <section className="py-16 bg-red-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">🔥 Flash Deals</h2>
                <p className="text-gray-600">Limited time offers - don't miss out!</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-red-600">
                  {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <div className="text-sm text-gray-500">Hours : Minutes : Seconds</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {flashSale.products?.slice(0, 4).map((product) => (
                <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group relative">
                  {/* Flash Sale Badge */}
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10">
                    {flashSale.discount_percentage}% OFF
                  </div>
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-bold z-10">
                    🔥 Hot
                  </div>

                  <ProductCard product={{
                    ...product,
                    discount_price: product.price * (1 - flashSale.discount_percentage / 100),
                    original_price: product.price,
                    is_featured: true,
                    in_stock: product.stock > 0,
                    stock: product.stock,
                    average_rating: product.rating || 0,
                    primary_image: product.image,
                    category_name: product.category?.name || 'Uncategorized'
                  }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-16 bg-red-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">🔥 Flash Deals</h2>
                <p className="text-gray-600">Limited time offers - don't miss out!</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-red-600">No Active Sales</div>
                <div className="text-sm text-gray-500">Check back later</div>
              </div>
            </div>
            <p className="text-center text-gray-600">No flash sales available at the moment.</p>
          </div>
        </section>
      )}
      {categories.length > 0 ? (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">Shop by Category</h2>
                <p className="text-gray-600">Find exactly what you're looking for</p>
              </div>
              <Link
                to="/products"
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center group"
              >
                View All Categories
                <ChevronRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.slice(0, 6).map((category) => (
                <Link
                  key={category.id}
                  to={`/products?category=${category.slug}`}
                  className="group cursor-pointer"
                >
                  <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                    <div className="relative mb-4">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                          <Package size={48} className="text-blue-600" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg transition-all duration-300"></div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.product_count || 0} items</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Shop by Category</h2>
              <p className="text-gray-600">Discover our product categories</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { name: 'Electronics', icon: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop' },
                { name: 'Fashion', icon: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&h=200&fit=crop' },
                { name: 'Home & Garden', icon: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop' },
                { name: 'Sports', icon: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop' },
                { name: 'Books', icon: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=200&fit=crop' },
                { name: 'Beauty', icon: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&h=200&fit=crop' }
              ].map((category, i) => (
                <div key={i} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <img
                    src={category.icon}
                    alt={category.name}
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-500">Premium Selection</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      {featuredProducts.length > 0 ? (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">Featured Products</h2>
                <p className="text-gray-600">Handpicked products just for you</p>
              </div>
              <Link
                to="/products?featured=true"
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center group"
              >
                View All Featured
                <ChevronRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      ) : newProducts.length > 0 ? (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">Featured Products</h2>
                <p className="text-gray-600">Our most popular and trending items</p>
              </div>
              <Link
                to="/products"
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center group"
              >
                View All Products
                <ChevronRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {newProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Featured Products</h2>
              <p className="text-gray-600">Our most popular and trending items</p>
            </div>

            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="text-gray-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Products Available</h3>
                <p className="text-gray-600 mb-6">
                  We're working on adding amazing products to our store. Check back soon!
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Browse Categories
                  <ChevronRight className="ml-2" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 text-blue-100">
            Subscribe to our newsletter for exclusive deals and new product updates
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                rating: 5,
                text: 'Amazing quality and fast delivery! The customer service is top-notch. Highly recommend GM-Buy for all your shopping needs.'
              },
              {
                rating: 5,
                text: 'Best online shopping experience ever. Great prices, authentic products, and excellent return policy. Will definitely shop again!'
              },
              {
                rating: 5,
                text: 'Love the variety of products and the user-friendly website. Delivery was super fast and packaging was perfect. 5 stars!'
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400 text-2xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 italic text-center">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and discover amazing products at great prices
          </p>
          <Link
            to="/products"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Browse All Products
            <ChevronRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
