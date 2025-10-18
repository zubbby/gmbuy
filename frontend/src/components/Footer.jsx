import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { CONFIG } from '../config';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">{CONFIG.SITE_NAME}</h3>
            <p className="text-gray-400 mb-4">
              Your trusted online shopping destination for quality merchandise at affordable prices.
            </p>
            <div className="flex space-x-4">
              {CONFIG.SOCIAL_MEDIA.facebook && (
                <a href={CONFIG.SOCIAL_MEDIA.facebook} className="hover:text-primary-400">
                  <Facebook size={20} />
                </a>
              )}
              {CONFIG.SOCIAL_MEDIA.twitter && (
                <a href={CONFIG.SOCIAL_MEDIA.twitter} className="hover:text-primary-400">
                  <Twitter size={20} />
                </a>
              )}
              {CONFIG.SOCIAL_MEDIA.instagram && (
                <a href={CONFIG.SOCIAL_MEDIA.instagram} className="hover:text-primary-400">
                  <Instagram size={20} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="hover:text-primary-400">About Us</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-primary-400">Shop</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-400">Contact</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary-400">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/shipping" className="hover:text-primary-400">Shipping Policy</Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-primary-400">Returns & Refunds</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary-400">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary-400">Terms & Conditions</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>{CONFIG.COMPANY_ADDRESS}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="flex-shrink-0" />
                <a href={`tel:${CONFIG.COMPANY_PHONE}`} className="hover:text-primary-400">
                  {CONFIG.COMPANY_PHONE}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="flex-shrink-0" />
                <a href={`mailto:${CONFIG.COMPANY_EMAIL}`} className="hover:text-primary-400">
                  {CONFIG.COMPANY_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} {CONFIG.SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
