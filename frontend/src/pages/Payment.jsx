import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { useCurrency } from '../context/CurrencyContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { CONFIG } from '../config';
import { CheckCircle, CreditCard } from 'lucide-react';

const Payment = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { currency } = useCurrency();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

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

  useEffect(() => {
    fetchOrder();
    loadPaystackScript();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await orderAPI.getById(orderId);
      setOrder(response.data);
    } catch (error) {
      toast.error('Order not found');
      navigate('/orders');
    } finally {
      setLoading(false);
    }
  };

  const loadPaystackScript = () => {
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    document.body.appendChild(script);
  };

  const handlePayment = () => {
    if (!window.PaystackPop) {
      toast.error('Payment system not loaded. Please refresh the page.');
      return;
    }

    const handler = window.PaystackPop.setup({
      key: CONFIG.PAYSTACK_PUBLIC_KEY,
      email: order.email,
      amount: Math.round(parseFloat(order.total) * 100), // Convert to kobo
      currency: currency?.code || 'NGN',
      ref: order.order_number,
      callback: async (response) => {
        setProcessing(true);
        try {
          await orderAPI.verifyPayment(orderId, response.reference);
          toast.success('Payment successful!');
          navigate(`/orders/${orderId}`);
        } catch (error) {
          toast.error('Payment verification failed');
        } finally {
          setProcessing(false);
        }
      },
      onClose: () => {
        toast.info('Payment cancelled');
      },
    });

    handler.openIframe();
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!order) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="card">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
              <CheckCircle className="text-green-600" size={48} />
            </div>
            <h1 className="text-3xl font-bold mb-2">Order Placed Successfully!</h1>
            <p className="text-gray-600">Order Number: {order.order_number}</p>
          </div>

          {/* Order Summary */}
          <div className="border-t border-b py-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-gray-600">
                    {item.product.name} x {item.quantity}
                  </span>
                  <span className="font-medium">
                    {formatPrice(parseFloat(item.price) * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{formatPrice(order.shipping_cost)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-3 border-t">
                <span>Total</span>
                <span className="text-primary-600">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Shipping Information */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
            <div className="text-gray-700 space-y-1">
              <p>{order.full_name}</p>
              <p>{order.email}</p>
              <p>{order.phone}</p>
              <p>{order.address}</p>
              <p>{order.city}, {order.state}</p>
              <p>{order.country} {order.postal_code}</p>
            </div>
          </div>

          {/* Payment Button */}
          {order.payment_status === 'pending' && (
            <div className="text-center">
              <button
                onClick={handlePayment}
                disabled={processing || !CONFIG.PAYSTACK_PUBLIC_KEY}
                className="btn-primary py-3 px-8 text-lg inline-flex items-center space-x-2 disabled:opacity-50"
              >
                <CreditCard size={24} />
                <span>{processing ? 'Processing...' : 'Pay Now with Paystack'}</span>
              </button>
              {!CONFIG.PAYSTACK_PUBLIC_KEY && (
                <p className="text-sm text-red-600 mt-2">
                  Payment gateway not configured. Please contact support.
                </p>
              )}
            </div>
          )}

          {order.payment_status === 'paid' && (
            <div className="text-center">
              <div className="inline-block p-3 bg-green-100 rounded-lg mb-4">
                <CheckCircle className="text-green-600" size={32} />
              </div>
              <p className="text-lg font-medium text-green-600 mb-4">Payment Completed</p>
              <button
                onClick={() => navigate(`/orders/${orderId}`)}
                className="btn-primary"
              >
                View Order Details
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;
