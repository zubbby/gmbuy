import React from 'react';
import { FileText, Scale, AlertTriangle, CheckCircle, Users, ShoppingBag } from 'lucide-react';

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-slate-900 to-zinc-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Please read these terms carefully before using our services
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">

            {/* Last Updated */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
              <p className="text-blue-800 text-sm">
                <strong>Last Updated:</strong> October 18, 2025
              </p>
            </div>

            {/* Agreement */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <FileText className="mr-3 text-gray-600" size={32} />
                Agreement to Terms
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                By accessing and using GM-Buy's services, you accept and agree to be bound by the terms and provision of this agreement.
                Please read these Terms and Conditions carefully before using our website or making any purchases.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If you do not agree to abide by the above, please do not use this service.
              </p>
            </div>

            {/* Use License */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Use License</h2>
              <div className="bg-green-50 rounded-xl p-6">
                <div className="flex items-start mb-4">
                  <CheckCircle className="text-green-600 mr-3 mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold text-lg text-green-800">Permission is granted to:</h3>
                    <ul className="mt-2 space-y-2 text-green-700">
                      <li>• Browse our website and view products</li>
                      <li>• Create an account for purchasing</li>
                      <li>• Make purchases using our payment system</li>
                      <li>• Contact customer service for support</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* User Responsibilities */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">User Responsibilities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-4 text-blue-800 flex items-center">
                    <Users className="mr-2" size={20} />
                    Account Security
                  </h3>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Keep login credentials confidential</li>
                    <li>• Provide accurate account information</li>
                    <li>• Update information when it changes</li>
                    <li>• Notify us of unauthorized access</li>
                  </ul>
                </div>
                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-4 text-purple-800 flex items-center">
                    <ShoppingBag className="mr-2" size={20} />
                    Purchasing Guidelines
                  </h3>
                  <ul className="space-y-2 text-purple-700">
                    <li>• Provide accurate shipping information</li>
                    <li>• Pay for orders promptly</li>
                    <li>• Accept delivery of ordered items</li>
                    <li>• Comply with age restrictions</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Prohibited Uses */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Prohibited Uses</h2>
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <div className="flex items-start mb-4">
                  <AlertTriangle className="text-red-600 mr-3 mt-1" size={20} />
                  <h3 className="font-semibold text-lg text-red-800">You may not:</h3>
                </div>
                <ul className="space-y-3 text-red-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Use the site for any illegal or unauthorized purpose
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Violate laws in your jurisdiction or internationally
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Interfere with or disrupt the site's functionality
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Attempt to gain unauthorized access to our systems
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Use automated tools to scrape or collect data
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Submit false or misleading information
                  </li>
                </ul>
              </div>
            </div>

            {/* Product Information */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Product Information</h2>
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                <p className="text-yellow-800 mb-4">
                  <strong>Disclaimer:</strong> We strive for accuracy in all product descriptions, images, and specifications.
                </p>
                <ul className="space-y-3 text-yellow-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Product images are for illustration purposes and may vary slightly from actual products
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Specifications and features may change without notice
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Colors may appear differently due to monitor settings
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Stock availability is subject to change
                  </li>
                </ul>
              </div>
            </div>

            {/* Pricing and Payments */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Pricing and Payments</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-3 text-green-800">Pricing</h3>
                  <ul className="space-y-2 text-green-700">
                    <li>• All prices are in Nigerian Naira (₦)</li>
                    <li>• Prices may change without prior notice</li>
                    <li>• Promotional prices are for limited time</li>
                    <li>• Taxes calculated at checkout</li>
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-3 text-blue-800">Payments</h3>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Secure payment processing</li>
                    <li>• Multiple payment methods accepted</li>
                    <li>• Payment confirmation required</li>
                    <li>• Failed payments may cancel orders</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Limitation of Liability</h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-gray-700 mb-4">
                  GM-Buy shall not be liable for any indirect, incidental, special, consequential, or punitive damages,
                  including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                </p>
                <p className="text-gray-700">
                  Our total liability shall not exceed the amount paid by you for the products or services in question.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-4 text-gray-800">Contact Us</h3>
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-800">Email</p>
                  <p className="text-gray-600">legal@gmbuy.com</p>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Phone</p>
                  <p className="text-gray-600">+234 900 000 0000</p>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Address</p>
                  <p className="text-gray-600">Lagos, Nigeria</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsAndConditions;
