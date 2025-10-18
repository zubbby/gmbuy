import React from 'react';
import { Truck, Shield, Clock, CheckCircle } from 'lucide-react';

const ShippingPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shipping Policy</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Fast, reliable, and secure delivery to your doorstep
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">

            {/* Shipping Methods */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <Truck className="mr-3 text-blue-600" size={32} />
                Shipping Methods
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="text-white" size={24} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Standard Shipping</h3>
                  <p className="text-gray-600 text-sm mb-3">2-3 business days</p>
                  <p className="text-blue-600 font-semibold">₦1,500 - ₦3,000</p>
                </div>
                <div className="bg-green-50 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="text-white" size={24} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Express Shipping</h3>
                  <p className="text-gray-600 text-sm mb-3">1-2 business days</p>
                  <p className="text-green-600 font-semibold">₦3,000 - ₦5,000</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-white" size={24} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
                  <p className="text-gray-600 text-sm mb-3">Orders over ₦50,000</p>
                  <p className="text-purple-600 font-semibold">FREE</p>
                </div>
              </div>
            </div>

            {/* Shipping Zones */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Delivery Areas</h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-green-600">✓ Available Areas</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Lagos (All LGAs)</li>
                      <li>• Abuja (FCT)</li>
                      <li>• Port Harcourt</li>
                      <li>• Kano</li>
                      <li>• Ibadan</li>
                      <li>• Benin City</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-orange-600">⚠ Limited Areas</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Rural areas (3-5 days)</li>
                      <li>• Remote locations</li>
                      <li>• Island communities</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Processing Time */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Order Processing</h2>
              <div className="bg-indigo-50 rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-indigo-600 mb-2">24 Hours</div>
                    <p className="text-gray-700">Order verification and payment confirmation</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-indigo-600 mb-2">1-2 Days</div>
                    <p className="text-gray-700">Product picking, packing, and quality check</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-indigo-600 mb-2">2-5 Days</div>
                    <p className="text-gray-700">Delivery to your doorstep</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Important Notes */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-4 text-yellow-800">Important Notes</h3>
              <ul className="space-y-3 text-yellow-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Orders placed after 2 PM may be processed the next business day
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Weekend and holiday orders will be processed on the next business day
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Delivery times may vary during peak seasons or due to unforeseen circumstances
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  All shipments are insured and trackable
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ShippingPolicy;
