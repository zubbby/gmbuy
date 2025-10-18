import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productAPI, cartAPI, wishlistAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  ShoppingCart, Star, Minus, Plus, Heart, Share2, Truck, Shield,
  RotateCcw, Award, ChevronRight, Eye, Zap, Package, Users,
  CheckCircle, ArrowRight, AlertCircle, Info
} from 'lucide-react';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { currency } = useCurrency();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('description');
  const [showImageModal, setShowImageModal] = useState(false);

  // Format price with currency
  const formatPrice = (price) => {
    if (!price || price === null || price === undefined) return '0';

    const numericPrice = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(numericPrice)) return '0';

    if (!currency || !currency.rate) {
      return `₦${numericPrice.toLocaleString()}`;
    }

    const convertedPrice = numericPrice / currency.rate;
    return `${currency.symbol}${convertedPrice.toLocaleString()}`;
  };

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      const response = await productAPI.getBySlug(slug);
      const productData = response.data;
      setProduct(productData);

      // Set primary image or first image
      const primaryImg = productData.images?.find(img => img.is_primary);
      setSelectedImage(primaryImg?.image || productData.images?.[0]?.image);
      setSelectedImageIndex(primaryImg ? productData.images.findIndex(img => img.is_primary) : 0);

      // Fetch related products
      if (productData.category) {
        try {
          const relatedResponse = await productAPI.getAll({
            category: productData.category.slug,
            exclude: productData.id,
            page_size: 4
          });
          setRelatedProducts(relatedResponse.data.results || []);
        } catch {
          console.error('Error fetching related products');
        }
      }
    } catch {
      console.error('Error fetching product');
      toast.error('Product not found');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  }, [slug, navigate]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    if (!product.in_stock) {
      toast.error('Product is out of stock');
      return;
    }

    try {
      await cartAPI.addItem({
        product_id: product.id,
        quantity: quantity
      });
      toast.success(`${product.name} added to cart!`);
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  const handleAddToWishlist = async (productId) => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to wishlist');
      navigate('/login');
      return;
    }

    try {
      // Check if product is already in wishlist
      const wishlist = await wishlistAPI.get();
      const isInWishlist = wishlist.data.products?.some(item => item.id === productId);

      if (isInWishlist) {
        await wishlistAPI.removeProduct(productId);
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.addProduct(productId);
        toast.success('Added to wishlist');
      }
    } catch {
      toast.error('Failed to update wishlist');
    }
  };

  const handleShareProduct = async (productName, productUrl) => {
    try {
      if (navigator.share) {
        // Use Web Share API if available (mobile)
        await navigator.share({
          title: productName,
          text: `Check out this product: ${productName}`,
          url: productUrl,
        });
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(productUrl);
        toast.success('Product link copied to clipboard!');
      }
    } catch {
      // Fallback if clipboard API fails
      toast.info('Share this product: ' + productUrl);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to submit a review');
      navigate('/login');
      return;
    }

    try {
      await productAPI.addReview(slug, {
        rating: reviewForm.rating,
        comment: reviewForm.comment
      });

      toast.success('Review submitted successfully!');
      setReviewForm({ rating: 5, comment: '' });

      // Refresh product data to show new review
      fetchProduct();
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('Failed to submit review');
    }
  };

  const prevImage = () => {
    if (product.images && selectedImageIndex > 0) {
      const prevIndex = selectedImageIndex - 1;
      setSelectedImageIndex(prevIndex);
      setSelectedImage(product.images[prevIndex].image);
    }
  };

  const nextImage = () => {
    if (product.images && selectedImageIndex < product.images.length - 1) {
      const nextIndex = selectedImageIndex + 1;
      setSelectedImageIndex(nextIndex);
      setSelectedImage(product.images[nextIndex].image);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return null;
  }

  const discountPercentage = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-indigo-600">Home</Link>
            <ChevronRight size={16} />
            <Link to="/products" className="hover:text-indigo-600">Products</Link>
            <ChevronRight size={16} />
            <Link to={`/products?category=${product.category?.slug}`} className="hover:text-indigo-600">
              {product.category?.name}
            </Link>
            <ChevronRight size={16} />
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section with Product Info */}
      <section className="bg-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Product Images Gallery */}
            <div className="space-y-4">
              {/* Main Image with Navigation */}
              <div className="relative bg-gray-100 rounded-2xl overflow-hidden group">
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={product.name}
                    className="w-full h-96 lg:h-[500px] object-contain cursor-pointer transition-transform duration-300 group-hover:scale-105"
                    onClick={() => setShowImageModal(true)}
                  />
                ) : (
                  <div className="w-full h-96 lg:h-[500px] flex items-center justify-center text-gray-400">
                    <Package size={64} />
                    <p className="ml-2">No Image Available</p>
                  </div>
                )}

                {/* Image Navigation Arrows */}
                {product.images && product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      disabled={selectedImageIndex === 0}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      <ChevronRight size={20} className="rotate-180" />
                    </button>
                    <button
                      onClick={nextImage}
                      disabled={selectedImageIndex === product.images.length - 1}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                {product.images && product.images.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {selectedImageIndex + 1} / {product.images.length}
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedImageIndex(index);
                        setSelectedImage(img.image);
                      }}
                      className={`border-2 rounded-lg overflow-hidden transition-all duration-200 ${
                        selectedImageIndex === index
                          ? 'border-indigo-500 ring-2 ring-indigo-200'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={img.image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-20 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div className="space-y-6">
              {/* Product Title & Rating */}
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={20}
                        className={
                          star <= product.average_rating
                            ? 'text-yellow-500 fill-current'
                            : 'text-gray-300'
                        }
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">
                    {product.average_rating > 0 ? `${product.average_rating.toFixed(1)}` : 'No reviews yet'}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-600">
                    {product.reviews?.length || 0} reviews
                  </span>
                </div>

                {/* Category */}
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
                  <span>Category:</span>
                  <Link
                    to={`/products?category=${product.category?.slug}`}
                    className="text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    {product.category?.name}
                  </Link>
                </div>
              </div>

              {/* Price Section */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    {product.discount_price ? (
                      <>
                        <span className="text-4xl font-bold text-green-600">
                          {formatPrice(product.discount_price)}
                        </span>
                        <span className="text-2xl text-gray-400 line-through">
                          {formatPrice(product.price)}
                        </span>
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {discountPercentage}% OFF
                        </span>
                      </>
                    ) : (
                      <span className="text-4xl font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Stock Status */}
                <div className="flex items-center space-x-2 mb-4">
                  {product.in_stock ? (
                    <div className="flex items-center text-green-600">
                      <CheckCircle size={20} className="mr-2" />
                      <span className="font-medium">In Stock</span>
                      <span className="text-gray-500 ml-2">({product.stock} available)</span>
                    </div>
                  ) : (
                    <div className="flex items-center text-red-600">
                      <AlertCircle size={20} className="mr-2" />
                      <span className="font-medium">Out of Stock</span>
                    </div>
                  )}
                </div>

                {/* Delivery Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Truck size={16} className="mr-2 text-green-600" />
                    <span>Free delivery over ₦50,000</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <RotateCcw size={16} className="mr-2 text-blue-600" />
                    <span>30-day returns</span>
                  </div>
                </div>
              </div>

              {/* Quantity Selector & Add to Cart */}
              {product.in_stock && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">Quantity</label>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center border-2 border-gray-200 rounded-lg">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="p-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors duration-200"
                        >
                          <Minus size={20} />
                        </button>
                        <span className="px-4 py-3 text-xl font-semibold min-w-[3rem] text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                          className="p-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors duration-200"
                        >
                          <Plus size={20} />
                        </button>
                      </div>
                      <span className="text-sm text-gray-500">
                        {product.stock} available
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={handleAddToCart}
                      disabled={!product.in_stock}
                      className={`flex items-center justify-center space-x-3 py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                        product.in_stock
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingCart size={20} />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      onClick={() => handleAddToWishlist(product.id)}
                      className="flex items-center justify-center space-x-2 py-4 px-6 border-2 border-gray-200 rounded-xl font-semibold text-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-300"
                    >
                      <Heart size={20} className="text-gray-600" />
                      <span>Add to Wishlist</span>
                    </button>
                  </div>

                  {/* Share Button */}
                  <button
                    onClick={() => handleShareProduct(product.name, window.location.href)}
                    className="flex items-center justify-center space-x-2 py-3 px-6 border-2 border-indigo-200 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition-colors duration-200"
                  >
                    <Share2 size={18} />
                    <span>Share Product</span>
                  </button>
                </div>
              )}

              {/* Product Features */}
              <div className="bg-indigo-50 rounded-2xl p-6">
                <h3 className="font-semibold text-lg mb-4 text-indigo-900">Why Choose This Product?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                      <Award className="text-white" size={16} />
                    </div>
                    <span className="text-sm text-indigo-700">Premium Quality</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="text-white" size={16} />
                    </div>
                    <span className="text-sm text-green-700">Satisfaction Guaranteed</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <Truck className="text-white" size={16} />
                    </div>
                    <span className="text-sm text-blue-700">Fast Delivery</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                      <Shield className="text-white" size={16} />
                    </div>
                    <span className="text-sm text-purple-700">Secure Shopping</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Tab Navigation */}
            <div className="border-b border-gray-200 mb-8">
              <nav className="flex space-x-8">
                {[
                  { id: 'description', label: 'Description', icon: Info },
                  { id: 'specifications', label: 'Specifications', icon: Package },
                  { id: 'reviews', label: 'Reviews', icon: Star },
                  { id: 'shipping', label: 'Shipping & Returns', icon: Truck }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <tab.icon size={18} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
              {activeTab === 'description' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Description</h2>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {product.description}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Specifications</h2>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-lg mb-4 text-gray-800">Physical Specs</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Weight:</span>
                            <span className="font-medium">{product.weight_kg || 'N/A'} kg</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Dimensions:</span>
                            <span className="font-medium">
                              {product.length_cm || 'N/A'} × {product.width_cm || 'N/A'} × {product.height_cm || 'N/A'} cm
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Stock:</span>
                            <span className="font-medium">{product.stock} units</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-4 text-gray-800">Additional Info</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">SKU:</span>
                            <span className="font-medium">{product.slug}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Category:</span>
                            <span className="font-medium">{product.category?.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Added:</span>
                            <span className="font-medium">
                              {new Date(product.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
                    <div className="flex items-center space-x-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={20}
                            className={
                              star <= product.average_rating
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-300'
                            }
                          />
                        ))}
                      </div>
                      <span className="text-gray-600">
                        {product.average_rating > 0 ? `${product.average_rating.toFixed(1)} out of 5` : 'No reviews yet'}
                      </span>
                    </div>
                  </div>

                  {/* Review Form */}
                  {isAuthenticated && (
                    <div className="bg-indigo-50 rounded-2xl p-6 mb-8">
                      <h3 className="font-semibold text-lg mb-4 text-indigo-900">Write a Review</h3>
                      <form onSubmit={handleSubmitReview}>
                        <div className="mb-4">
                          <label className="block text-gray-700 font-medium mb-3">Rating</label>
                          <div className="flex space-x-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                                className="focus:outline-none"
                              >
                                <Star
                                  size={32}
                                  className={
                                    star <= reviewForm.rating
                                      ? 'text-yellow-500 fill-current'
                                      : 'text-gray-300 hover:text-yellow-400'
                                  }
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="mb-4">
                          <label className="block text-gray-700 font-medium mb-3">Your Review</label>
                          <textarea
                            value={reviewForm.comment}
                            onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                            rows="4"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                            placeholder="Share your experience with this product..."
                            required
                          />
                        </div>
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200"
                        >
                          Submit Review
                        </button>
                      </form>
                    </div>
                  )}

                  {/* Reviews List */}
                  <div className="space-y-6">
                    {product.reviews && product.reviews.length > 0 ? (
                      product.reviews.map((review) => (
                        <div key={review.id} className="bg-gray-50 rounded-xl p-6">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                                <span className="text-white font-semibold text-sm">
                                  {review.user.username.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <span className="font-semibold text-gray-900">
                                  {review.user.username}
                                </span>
                                <div className="flex items-center space-x-2 mt-1">
                                  <div className="flex">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star
                                        key={star}
                                        size={14}
                                        className={
                                          star <= review.rating
                                            ? 'text-yellow-500 fill-current'
                                            : 'text-gray-300'
                                        }
                                      />
                                    ))}
                                  </div>
                                  <span className="text-sm text-gray-500">
                                    {new Date(review.created_at).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12">
                        <Star className="mx-auto text-gray-300 mb-4" size={48} />
                        <p className="text-gray-600 text-lg">No reviews yet.</p>
                        <p className="text-gray-500">Be the first to review this product!</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping & Returns</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-blue-50 rounded-xl p-6">
                      <div className="flex items-center mb-4">
                        <Truck className="text-blue-600 mr-3" size={24} />
                        <h3 className="font-semibold text-lg text-blue-900">Shipping Information</h3>
                      </div>
                      <ul className="space-y-3 text-blue-800">
                        <li className="flex items-start">
                          <CheckCircle size={16} className="mr-2 mt-0.5 text-green-600" />
                          <span>Free shipping on orders over ₦50,000</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle size={16} className="mr-2 mt-0.5 text-green-600" />
                          <span>Standard delivery: 2-3 business days</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle size={16} className="mr-2 mt-0.5 text-green-600" />
                          <span>Express delivery: 1-2 business days</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle size={16} className="mr-2 mt-0.5 text-green-600" />
                          <span>Tracked delivery with insurance</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-green-50 rounded-xl p-6">
                      <div className="flex items-center mb-4">
                        <RotateCcw className="text-green-600 mr-3" size={24} />
                        <h3 className="font-semibold text-lg text-green-900">Returns & Exchanges</h3>
                      </div>
                      <ul className="space-y-3 text-green-800">
                        <li className="flex items-start">
                          <CheckCircle size={16} className="mr-2 mt-0.5 text-blue-600" />
                          <span>30-day return policy</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle size={16} className="mr-2 mt-0.5 text-blue-600" />
                          <span>Free return shipping</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle size={16} className="mr-2 mt-0.5 text-blue-600" />
                          <span>Items must be in original condition</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle size={16} className="mr-2 mt-0.5 text-blue-600" />
                          <span>Quick refund processing</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Related Products</h2>
              <p className="text-xl text-gray-600">You might also like these items</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div key={relatedProduct.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                  <div className="relative h-48 overflow-hidden">
                    {relatedProduct.primary_image ? (
                      <img
                        src={relatedProduct.primary_image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                        <Package className="text-gray-400" size={32} />
                      </div>
                    )}

                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button className="w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg">
                        <Heart size={16} className="text-gray-600" />
                      </button>
                      <button className="w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg">
                        <Eye size={16} className="text-gray-600" />
                      </button>
                    </div>

                    {/* Stock Badge */}
                    {!relatedProduct.in_stock && (
                      <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Out of Stock
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <Link
                      to={`/products/${relatedProduct.slug}`}
                      className="block group-hover:text-indigo-600 transition-colors duration-200"
                    >
                      <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                        {relatedProduct.name}
                      </h3>
                    </Link>

                    <div className="flex items-center space-x-2 mb-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={14}
                            className={
                              star <= (relatedProduct.average_rating || 0)
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-300'
                            }
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">
                        {relatedProduct.average_rating > 0 ? `${relatedProduct.average_rating.toFixed(1)}` : 'No reviews'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-indigo-600">
                        {formatPrice(relatedProduct.final_price)}
                      </span>
                      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                        Quick View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setShowImageModal(false)}>
          <div className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
            />
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-200"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
