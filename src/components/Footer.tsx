import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Phone, Mail, MapPin, Facebook, Linkedin, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-yellow-500 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Raha Recruitment</h3>
                <p className="text-sm text-gray-400">Foreign Employment Agency</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Licensed and trusted employment agency connecting Ethiopian talent with global opportunities through ethical recruitment practices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300">CV Writing & Profile Enhancement</li>
              <li className="text-gray-300">Document Preparation</li>
              <li className="text-gray-300">Visa Processing Coordination</li>
              <li className="text-gray-300">Pre-Departure Training</li>
              <li className="text-gray-300">Employer Verification</li>
              <li className="text-gray-300">Job Placement Support</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-gray-300">Main Office:</p>
                  <p className="text-gray-400">Gojam bernda</p>
                  <p className="text-gray-400">Addis Ababa, Ethiopia</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-500" />
                <span className="text-gray-300 text-sm">+251 92 765 0320</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-green-500" />
                <span className="text-gray-300 text-sm">rahaforeignemploymentagent@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-300 text-sm">WhatsApp: +251 92 765 0320</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications & Legal */}
      {/* <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div>
              <p className="text-sm text-gray-400">
                Licensed by: Ministry of Labor and Social Affairs | License No: [LICENSE-NUMBER]
              </p>
              <p className="text-sm text-gray-400">
                Accredited by: Private Employment Agency Licensing Service
              </p>
            </div>
            <div className="text-right">
              <div className="flex justify-end space-x-4 text-sm text-gray-400">
                <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                <Link to="/ethics" className="hover:text-white transition-colors">Ethical Recruitment</Link>
              </div>
            </div>
          </div>
        </div>
      </div> */} 

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-400">
            © 2025 Raha Recruitment Foreign Employment Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;