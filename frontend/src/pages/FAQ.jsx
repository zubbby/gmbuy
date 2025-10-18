import React, { useState } from 'react';
import { CONFIG } from '../config';
import { HelpCircle, ChevronDown, ChevronUp, Search, ExternalLink, Mail, Phone, MessageCircle } from 'lucide-react';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const faqs = [
    {
      category: 'Orders & Shipping',
      questions: [
        {
          question: 'How do I track my order?',
          answer: 'You can track your order by logging into your account and visiting the "My Orders" section. You\'ll find real-time tracking information there. You can also use the tracking number provided in your order confirmation email.'
        },
        {
          question: 'How long does delivery take?',
          answer: 'Standard delivery takes 3-5 business days within Lagos, and 5-7 business days for other locations in Nigeria. Express delivery (1-2 business days) is available for an additional fee.'
        },
        {
          question: 'Can I change my delivery address after placing an order?',
          answer: 'You can update your delivery address within 1 hour of placing your order by contacting our customer support team. After that, address changes may not be possible due to order processing.'
        },
        {
          question: 'What should I do if my order is delayed?',
          answer: 'If your order is delayed beyond the estimated delivery time, please contact our customer support team with your order number. We\'ll investigate and provide you with an update within 24 hours.'
        }
      ]
    },
    {
      category: 'Payments & Refunds',
      questions: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, MasterCard, Verve), bank transfers, mobile money payments, and PayPal for your convenience and security.'
        },
        {
          question: 'Is my payment information secure?',
          answer: 'Yes, we use industry-standard SSL encryption and secure payment gateways. Your payment information is never stored on our servers and is processed securely through certified payment providers.'
        },
        {
          question: 'How long do refunds take to process?',
          answer: 'Refunds are processed within 3-5 business days after we receive and inspect the returned item. The refund will appear in your original payment method within 7-10 business days depending on your bank.'
        },
        {
          question: 'Can I cancel my order after payment?',
          answer: 'You can cancel your order within 1 hour of placing it for a full refund. After that, cancellation may not be possible if the order has already been processed and shipped.'
        }
      ]
    },
    {
      category: 'Returns & Exchanges',
      questions: [
        {
          question: 'What is your return policy?',
          answer: 'We offer a 30-day return policy for most items. Products must be in their original condition with tags attached and packaging intact. Some items like personalized products may not be eligible for return.'
        },
        {
          question: 'How do I initiate a return?',
          answer: 'To initiate a return, log into your account, go to "My Orders", select the order, and click "Return Item". You can also contact our customer support team for assistance with the return process.'
        },
        {
          question: 'Who pays for return shipping?',
          answer: 'For defective or incorrect items, we provide a prepaid return label. For change of mind returns, customers are responsible for return shipping costs unless the item was damaged during transit.'
        },
        {
          question: 'How long does the exchange process take?',
          answer: 'Once we receive your returned item, we process exchanges within 2-3 business days. You\'ll receive a confirmation email with tracking information for your replacement item.'
        }
      ]
    },
    {
      category: 'Products & Quality',
      questions: [
        {
          question: 'Are your products authentic?',
          answer: 'Yes, all products sold on {CONFIG.SITE_NAME} are 100% authentic and sourced directly from authorized distributors and manufacturers. We guarantee the authenticity of every item.'
        },
        {
          question: 'Do you offer warranties on products?',
          answer: 'Most products come with manufacturer warranties. Electronics typically have 1-2 year warranties, while other products may have different warranty periods. Check the product description for specific warranty information.'
        },
        {
          question: 'Can I see product reviews before purchasing?',
          answer: 'Yes, we display verified customer reviews and ratings for all products. You can read detailed reviews from other customers who have purchased and used the products.'
        },
        {
          question: 'Are there size guides available?',
          answer: 'Yes, we provide detailed size charts and measurement guides for clothing, shoes, and other sized items. These can be found in the product description or by clicking the "Size Guide" button.'
        }
      ]
    },
    {
      category: 'Account & Support',
      questions: [
        {
          question: 'How do I create an account?',
          answer: 'You can create an account by clicking "Sign Up" on our website. You\'ll need to provide your email address, create a password, and fill in your basic information. Account creation is free and takes less than 2 minutes.'
        },
        {
          question: 'I forgot my password. How do I reset it?',
          answer: 'Click "Forgot Password" on the login page. Enter your email address and we\'ll send you a password reset link. The link expires in 24 hours for security reasons.'
        },
        {
          question: 'How can I contact customer support?',
          answer: 'You can reach us via phone, email, or our contact form. Our support team is available Monday-Friday, 9 AM - 6 PM WAT. We typically respond to emails within 24 hours.'
        },
        {
          question: 'Do you offer live chat support?',
          answer: 'Yes, we offer live chat support during business hours (Monday-Friday, 9 AM - 6 PM WAT). Look for the chat widget in the bottom right corner of our website.'
        }
      ]
    }
  ];

  const filteredFAQs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(faq =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              Find quick answers to common questions about our products, services, and policies
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-14 pr-6 py-4 text-lg border-0 rounded-2xl shadow-lg focus:ring-4 focus:ring-white/30 bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="mx-auto text-gray-400 mb-4" size={64} />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No FAQs Found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search terms or browse our categories below.</p>
              <button
                onClick={() => setSearchTerm('')}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {filteredFAQs.map((category, categoryIndex) => (
                <div key={categoryIndex} className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                    <HelpCircle className="mr-4 text-indigo-600" size={32} />
                    {category.category}
                  </h2>

                  <div className="space-y-4">
                    {category.questions.map((faq, faqIndex) => (
                      <div key={faqIndex} className="border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => setExpandedFAQ(expandedFAQ === `${categoryIndex}-${faqIndex}` ? null : `${categoryIndex}-${faqIndex}`)}
                          className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                        >
                          <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                          {expandedFAQ === `${categoryIndex}-${faqIndex}` ? (
                            <ChevronUp className="text-indigo-600 flex-shrink-0" size={20} />
                          ) : (
                            <ChevronDown className="text-indigo-600 flex-shrink-0" size={20} />
                          )}
                        </button>
                        {expandedFAQ === `${categoryIndex}-${faqIndex}` && (
                          <div className="px-6 pb-4 bg-gray-50">
                            <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still Need Help Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Still Need Help?</h2>
            <p className="text-xl mb-8 text-indigo-100">
              Can&apos;t find what you&apos;re looking for? Our customer support team is here to help you with any questions or concerns.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Mail className="mx-auto text-white mb-4" size={32} />
                <h3 className="font-bold text-xl mb-2">Email Support</h3>
                <p className="text-indigo-100 mb-4">Get detailed help via email</p>
                <a href={`mailto:${CONFIG.COMPANY_EMAIL}`} className="text-white hover:text-indigo-200 font-semibold flex items-center justify-center">
                  {CONFIG.COMPANY_EMAIL}
                  <ExternalLink size={16} className="ml-2" />
                </a>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Phone className="mx-auto text-white mb-4" size={32} />
                <h3 className="font-bold text-xl mb-2">Phone Support</h3>
                <p className="text-indigo-100 mb-4">Speak directly with our team</p>
                <a href={`tel:${CONFIG.COMPANY_PHONE}`} className="text-white hover:text-indigo-200 font-semibold flex items-center justify-center">
                  {CONFIG.COMPANY_PHONE}
                  <ExternalLink size={16} className="ml-2" />
                </a>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <MessageCircle className="mx-auto text-white mb-4" size={32} />
                <h3 className="font-bold text-xl mb-2">Live Chat</h3>
                <p className="text-indigo-100 mb-4">Get instant help online</p>
                <button className="text-white hover:text-indigo-200 font-semibold">
                  Start Chat
                  <ExternalLink size={16} className="ml-2" />
                </button>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="font-bold text-2xl mb-4">Business Hours</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div>
                  <p className="font-semibold mb-2">Monday - Friday</p>
                  <p className="text-indigo-100">9:00 AM - 6:00 PM WAT</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Saturday</p>
                  <p className="text-indigo-100">10:00 AM - 4:00 PM WAT</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Sunday</p>
                  <p className="text-indigo-100">Closed</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Response Time</p>
                  <p className="text-indigo-100">Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
