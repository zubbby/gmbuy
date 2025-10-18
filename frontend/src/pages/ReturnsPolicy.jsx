import React from 'react';
import { RefreshCw, Shield, Clock, Package, CheckCircle, XCircle } from 'lucide-react';

const ReturnsPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Returns & Refunds</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Shop with confidence - easy returns and hassle-free refunds
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">

            {/* Return Policy Overview */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <RefreshCw className="mr-3 text-green-600" size={32} />
                Return Policy Overview
              </h2>
              <div className="bg-green-50 rounded-xl p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-green-600 mb-2">30 Days</div>
                    <p className="text-gray-700">Return window for unused items</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600 mb-2">Free Returns</div>
                    <p className="text-gray-700">No cost for return shipping</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600 mb-2">7 Days</div>
                    <p className="text-gray-700">Refund processing time</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Return Conditions */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Return Conditions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-4 text-green-800 flex items-center">
                    <CheckCircle className="mr-2" size={20} />
                    Eligible for Return
                  </h3>
                  <ul className="space-y-3 text-green-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Items in original condition and packaging
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Products with tags and seals intact
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Items returned within 30 days of delivery
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Proof of purchase (order number)
                    </li>
                  </ul>
                </div>
                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-4 text-red-800 flex items-center">
                    <XCircle className="mr-2" size={20} />
                    Not Eligible for Return
                  </h3>
                  <ul className="space-y-3 text-red-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Used or damaged items
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Items without original packaging
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Personal care products (opened)
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Items returned after 30 days
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Return Process */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Return</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 mt-1">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Contact Customer Service</h3>
                    <p className="text-gray-600">Call us at +2349000000000 or email support@gmbuy.com with your order number</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 mt-1">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Package Your Items</h3>
                    <p className="text-gray-600">Pack items in original packaging with all accessories and documentation</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 mt-1">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Ship or Drop Off</h3>
                    <p className="text-gray-600">We'll provide a prepaid return label or you can drop off at our collection points</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 mt-1">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Refund Processed</h3>
                    <p className="text-gray-600">Once received and inspected, we'll process your refund within 7 business days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Refund Information */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Refund Information</h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-gray-800">Refund Methods</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Original payment method (recommended)</li>
                      <li>• Store credit (processed faster)</li>
                      <li>• Bank transfer (for large amounts)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-gray-800">Processing Time</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Credit/Debit cards: 5-7 business days</li>
                      <li>• Bank transfers: 1-3 business days</li>
                      <li>• Store credit: Immediate</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Cases */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-4 text-blue-800">Special Cases</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2 text-blue-700">Defective Products</h4>
                  <p className="text-blue-600 text-sm">Full refund or replacement within 7 days of delivery</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-blue-700">Wrong Item Delivered</h4>
                  <p className="text-blue-600 text-sm">Free return and correct item sent immediately</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-blue-700">Missing Items</h4>
                  <p className="text-blue-600 text-sm">Partial refund or replacement items sent</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-blue-700">Size/Color Issues</h4>
                  <p className="text-blue-600 text-sm">Exchange available within 14 days</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ReturnsPolicy;
