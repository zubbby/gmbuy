import React from 'react';
import { CONFIG } from '../config';
import { Package, Truck, ShieldCheck, Award, Users, Target, Heart, Globe, Star, TrendingUp, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              About {CONFIG.SITE_NAME}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              Your trusted online shopping destination for quality merchandise at affordable prices.
              We&apos;re passionate about connecting customers with exceptional products worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <Users className="text-blue-300" size={24} />
                <span className="font-semibold">10,000+ Happy Customers</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <Globe className="text-green-300" size={24} />
                <span className="font-semibold">50+ Countries Served</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <Star className="text-yellow-300" size={24} />
                <span className="font-semibold">4.9/5 Customer Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section with Image */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                {CONFIG.SITE_NAME} was founded in 2020 with a simple mission: to provide customers with access to
                high-quality products at competitive prices, all while delivering exceptional customer service.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                What started as a small online store has grown into a trusted marketplace serving customers
                across Nigeria and beyond. We understand the importance of trust when shopping online, which is
                why we work tirelessly to ensure every transaction is secure, every product meets our quality
                standards, and every customer is satisfied with their purchase.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
                  <CheckCircle size={20} />
                  <span className="font-semibold">Trusted by 10,000+ customers</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
                  alt="Our Story"
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-4 shadow-lg">
                  <Heart className="text-red-500" size={32} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="relative">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-green-500 rounded-full p-3 mr-4">
                    <Target className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                    <p className="text-gray-600">What drives us every day</p>
                  </div>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  To democratize access to quality products by providing a seamless, trustworthy, and affordable
                  online shopping experience that puts customers first. We believe everyone deserves access to
                  great products without compromising on quality or breaking the bank.
                </p>
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop"
                  alt="Mission"
                  className="w-full h-48 object-cover rounded-xl mt-6"
                />
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-purple-500 rounded-full p-3 mr-4">
                    <Globe className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                    <p className="text-gray-600">Where we&apos;re headed</p>
                  </div>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  To become the most trusted and beloved online marketplace in Africa, known for our commitment
                  to quality, customer satisfaction, and innovation. We envision a world where great products are
                  accessible to everyone, regardless of location or budget.
                </p>
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop"
                  alt="Vision"
                  className="w-full h-48 object-cover rounded-xl mt-6"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-xl text-blue-100">Trusted by customers worldwide</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">10K+</div>
              <div className="text-blue-100">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">1M+</div>
              <div className="text-blue-100">Products Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">4.9★</div>
              <div className="text-blue-100">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose {CONFIG.SITE_NAME}?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re committed to providing the best online shopping experience with these core values
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="inline-block p-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Package className="text-white" size={40} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Wide Selection</h3>
              <p className="text-gray-600 leading-relaxed">
                Thousands of quality products across multiple categories from trusted brands worldwide
              </p>
            </div>

            <div className="card text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="inline-block p-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Truck className="text-white" size={40} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Fast Delivery</h3>
              <p className="text-gray-600 leading-relaxed">
                Lightning-fast shipping with real-time tracking, secure packaging, and reliable logistics
              </p>
            </div>

            <div className="card text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="inline-block p-6 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="text-white" size={40} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Secure Shopping</h3>
              <p className="text-gray-600 leading-relaxed">
                100% secure payment processing with SSL encryption and multiple payment options
              </p>
            </div>

            <div className="card text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="inline-block p-6 bg-gradient-to-br from-orange-500 to-red-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="text-white" size={40} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Quality Assurance</h3>
              <p className="text-gray-600 leading-relaxed">
                Every product is carefully selected, verified for quality, and backed by our guarantee
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The passionate people behind {CONFIG.SITE_NAME}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'CEO & Founder',
                image: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=300&h=300&fit=crop&crop=face',
                bio: 'Visionary leader with 10+ years in e-commerce'
              },
              {
                name: 'Michael Chen',
                role: 'CTO',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
                bio: 'Tech innovator specializing in scalable platforms'
              },
              {
                name: 'Emily Rodriguez',
                role: 'Head of Customer Experience',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
                bio: 'Customer satisfaction expert with global experience'
              },
              {
                name: 'David Kim',
                role: 'Head of Operations',
                image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
                bio: 'Logistics and supply chain optimization specialist'
              }
            ].map((member, index) => (
              <div key={index} className="card text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Milestones that shaped our growth</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-500 to-indigo-600"></div>

            <div className="space-y-12">
              {[
                {
                  year: '2020',
                  title: 'Founded',
                  description: 'Started as a small online store in Lagos',
                  icon: Star,
                  side: 'left'
                },
                {
                  year: '2021',
                  title: 'First 1,000 Customers',
                  description: 'Reached our first major milestone',
                  icon: Users,
                  side: 'right'
                },
                {
                  year: '2022',
                  title: 'Expanded Nationwide',
                  description: 'Launched delivery across all Nigerian states',
                  icon: Truck,
                  side: 'left'
                },
                {
                  year: '2023',
                  title: 'International Expansion',
                  description: 'Started serving customers across Africa',
                  icon: Globe,
                  side: 'right'
                },
                {
                  year: '2024',
                  title: '10,000+ Customers',
                  description: 'Achieved major growth milestone',
                  icon: TrendingUp,
                  side: 'left'
                }
              ].map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${milestone.side === 'left' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-full md:w-5/12 ${milestone.side === 'left' ? 'pr-8' : 'pl-8'}`}>
                    <div className={`card ${milestone.side === 'left' ? 'text-right' : 'text-left'}`}>
                      <div className="flex items-center mb-3">
                        <div className="bg-blue-500 rounded-full p-2 mr-3">
                          <milestone.icon className="text-white" size={20} />
                        </div>
                        <div className={`font-bold text-2xl text-blue-600 ${milestone.side === 'left' ? 'order-first' : ''}`}>
                          {milestone.year}
                        </div>
                      </div>
                      <h3 className="font-bold text-xl text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Don&apos;t just take our word for it</p>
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
            ].map((testimonial, index) => (
              <div key={index} className="card group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current text-2xl" />
                  ))}
                </div>
                <p className="text-gray-700 italic text-center">&quot;{testimonial.text}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Start Shopping?</h2>
            <p className="text-xl mb-8 text-indigo-100">
              Join thousands of satisfied customers and discover amazing products at great prices
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/products" className="inline-flex items-center bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Shop Now
                <Package className="ml-2" size={20} />
              </a>
              <a href="/contact" className="inline-flex items-center bg-indigo-500/20 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
