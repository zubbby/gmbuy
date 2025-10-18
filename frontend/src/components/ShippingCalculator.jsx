import React, { useState, useEffect } from 'react';
import { Truck, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const ShippingCalculator = ({ cartItems, userLocation, onShippingCalculated, selectedMethod, onMethodSelected }) => {
  const [shippingMethods, setShippingMethods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cartItems.length > 0 && userLocation) {
      calculateShipping();
    }
  }, [cartItems, userLocation]);

  const calculateShipping = async () => {
    setLoading(true);
    setError(null);

    try {
      // Prepare cart items for API
      const itemsForAPI = cartItems.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity,
        weight: item.product.weight_kg || 0.1
      }));

      const response = await fetch('/api/shop/shipping/calculate/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: itemsForAPI,
          destination: userLocation
        })
      });

      if (!response.ok) {
        throw new Error('Failed to calculate shipping');
      }

      const data = await response.json();
      setShippingMethods(data.methods || []);

      // Auto-select cheapest method if none selected
      if (data.methods && data.methods.length > 0 && !selectedMethod) {
        const cheapest = data.methods[0];
        onMethodSelected(cheapest);
        onShippingCalculated(cheapest);
      }
    } catch (err) {
      console.error('Shipping calculation error:', err);
      setError('Unable to calculate shipping costs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMethodSelect = (method) => {
    onMethodSelected(method);
    onShippingCalculated(method);
  };

  if (!userLocation) {
    return (
      <div className="bg-gray-50 rounded-lg p-4 border">
        <div className="flex items-center text-gray-500">
          <Truck className="mr-2" size={20} />
          <span>Please enter your shipping address to calculate costs</span>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg p-6 border">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mr-3"></div>
          <span className="text-gray-600">Calculating shipping options...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 rounded-lg p-4 border border-red-200">
        <div className="flex items-center text-red-700">
          <AlertCircle className="mr-2" size={20} />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  if (shippingMethods.length === 0) {
    return (
      <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
        <div className="flex items-center text-yellow-700">
          <AlertCircle className="mr-2" size={20} />
          <span>No shipping methods available for this location</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border">
      <div className="p-6 border-b">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Truck className="mr-2 text-indigo-600" size={20} />
          Shipping Options
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Choose your preferred delivery method
        </p>
      </div>

      <div className="divide-y">
        {shippingMethods.map((method) => (
          <div
            key={method.id}
            className={`p-4 cursor-pointer transition-all duration-200 ${
              selectedMethod?.id === method.id
                ? 'bg-indigo-50 border-l-4 border-indigo-500'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => handleMethodSelect(method)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    checked={selectedMethod?.id === method.id}
                    onChange={() => handleMethodSelect(method)}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{method.name}</h4>
                    {method.description && (
                      <p className="text-sm text-gray-600 mt-1">{method.description}</p>
                    )}
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Clock className="mr-1" size={14} />
                        <span>{method.estimated_delivery}</span>
                      </div>
                      {method.is_free_shipping && (
                        <div className="flex items-center text-green-600 font-medium">
                          <CheckCircle className="mr-1" size={14} />
                          <span>FREE</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-right ml-4">
                <div className={`font-semibold ${method.is_free_shipping ? 'text-green-600' : 'text-gray-900'}`}>
                  {method.is_free_shipping ? 'FREE' : `₦${method.total_cost.toLocaleString()}`}
                </div>
                {!method.is_free_shipping && method.total_cost > 0 && (
                  <div className="text-xs text-gray-500 mt-1">
                    Base: ₦{method.base_cost.toLocaleString()}
                    {method.weight_cost > 0 && ` + ₦${method.weight_cost.toLocaleString()} weight`}
                    {method.item_cost > 0 && ` + ₦${method.item_cost.toLocaleString()} items`}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-gray-50 rounded-b-lg">
        <div className="text-sm text-gray-600">
          <p>• Delivery times are estimates and may vary based on location</p>
          <p>• Free shipping applies to orders meeting the minimum threshold</p>
          <p>• All shipments are insured and trackable</p>
        </div>
      </div>
    </div>
  );
};

export default ShippingCalculator;
