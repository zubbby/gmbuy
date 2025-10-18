import React, { useState } from 'react';
import { CONFIG } from '../config';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, HelpCircle, ChevronDown, ChevronUp, ExternalLink, Facebook, Twitter, Instagram, Linkedin, Youtube, MapPinIcon } from 'lucide-react';
import { toast } from 'react-toastify';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    // Simulate sending email
    setTimeout(() => {
      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSending(false);
    }, 1000);
  };

  const faqs = [
    {
      question: 'How do I track my order?',
      answer: 'You can track your order by logging into your account and visiting the "My Orders" section. You\'ll find real-time tracking information there.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, bank transfers, and mobile money payments for your convenience.'
    },
    {
      question: 'How long does delivery take?',
      answer: 'Standard delivery takes 3-5 business days within Lagos, and 5-7 business days for other locations in Nigeria.'
    },
    {
      question: 'Can I return or exchange items?',
      answer: 'Yes, we offer a 30-day return policy. Items must be in original condition with tags attached. Contact our support team to initiate a return.'
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Currently, we ship within Nigeria. We\'re working on expanding our services to other African countries soon.'
    },
    {
      question: 'How can I contact customer support?',
      answer: 'You can reach us via phone, email, or our contact form. Our support team is available Monday-Friday, 9 AM - 6 PM WAT.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              Have a question? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <MessageCircle className="text-blue-300" size={24} />
                <span className="font-semibold">24/7 Support Available</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <Clock className="text-green-300" size={24} />
                <span className="font-semibold">Quick Response Time</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information & Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Get in Touch</h2>

              <div className="space-y-8">
                <div className="flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full">
                    <Mail className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">Email Us</h3>
                    <p className="text-gray-600 mb-3">Send us an email and we&apos;ll respond within 24 hours</p>
                    <a href={`mailto:${CONFIG.COMPANY_EMAIL}`} className="text-blue-600 hover:text-blue-700 font-semibold flex items-center">
                      {CONFIG.COMPANY_EMAIL}
                      <ExternalLink size={16} className="ml-1" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full">
                    <Phone className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">Call Us</h3>
                    <p className="text-gray-600 mb-3">Speak directly with our customer support team</p>
                    <a href={`tel:${CONFIG.COMPANY_PHONE}`} className="text-green-600 hover:text-green-700 font-semibold flex items-center">
                      {CONFIG.COMPANY_PHONE}
                      <ExternalLink size={16} className="ml-1" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full">
                    <MapPin className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">Visit Us</h3>
                    <p className="text-gray-600 mb-3">Come to our headquarters in Lagos</p>
                    <p className="text-purple-600 font-semibold">{CONFIG.COMPANY_ADDRESS}</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="mt-12 p-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
                <h3 className="font-bold text-2xl text-gray-900 mb-6 flex items-center">
                  <Clock className="mr-3 text-indigo-600" size={28} />
                  Business Hours
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Monday - Friday</span>
                    <span className="text-indigo-600 font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Saturday</span>
                    <span className="text-indigo-600 font-semibold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Sunday</span>
                    <span className="text-red-600 font-semibold">Closed</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Holidays</span>
                    <span className="text-orange-600 font-semibold">Limited Support</span>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg">
                <h3 className="font-bold text-xl text-gray-900 mb-6">Follow Us</h3>
                <div className="flex space-x-4">
                  {CONFIG.SOCIAL_MEDIA.facebook && (
                    <a href={CONFIG.SOCIAL_MEDIA.facebook} className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                      <Facebook size={20} />
                    </a>
                  )}
                  {CONFIG.SOCIAL_MEDIA.twitter && (
                    <a href={CONFIG.SOCIAL_MEDIA.twitter} className="p-3 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors">
                      <Twitter size={20} />
                    </a>
                  )}
                  {CONFIG.SOCIAL_MEDIA.instagram && (
                    <a href={CONFIG.SOCIAL_MEDIA.instagram} className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all">
                      <Instagram size={20} />
                    </a>
                  )}
                  {CONFIG.SOCIAL_MEDIA.linkedin && (
                    <a href={CONFIG.SOCIAL_MEDIA.linkedin} className="p-3 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-colors">
                      <Linkedin size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-3">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                      placeholder="What can we help you with?"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 resize-none"
                      placeholder="Please describe your question or concern in detail..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                  >
                    {sending ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Map Section */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <MapPinIcon className="mr-3 text-red-500" size={28} />
                  Find Us on the Map
                </h3>
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPinIcon className="mx-auto text-gray-400 mb-4" size={48} />
                    <p className="text-gray-600">Interactive map would be embedded here</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Address: {CONFIG.COMPANY_ADDRESS}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find quick answers to common questions about our products and services
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className="flex items-center">
                    <HelpCircle className="text-indigo-600 mr-4" size={20} />
                    <span className="font-semibold text-gray-900">{faq.question}</span>
                  </div>
                  {expandedFAQ === index ? (
                    <ChevronUp className="text-gray-500" size={20} />
                  ) : (
                    <ChevronDown className="text-gray-500" size={20} />
                  )}
                </button>
                {expandedFAQ === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Stay Connected</h2>
            <p className="text-xl mb-8 text-purple-100">
              Subscribe to our newsletter for exclusive deals, new product updates, and helpful shopping tips
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center">
                Subscribe
                <ExternalLink size={16} className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
