import React from 'react';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Sparkles } from 'lucide-react';
import './assets/styles.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20">
      {/* Main Footer */}
      <div className="glass-effect backdrop-blur-lg border-t border-white/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white font-display">SalesSavvy</h3>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Your one-stop destination for amazing products with unbeatable prices. 
                Experience shopping like never before.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300 group">
                  <Facebook className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300 group">
                  <Twitter className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300 group">
                  <Instagram className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300 group">
                  <Linkedin className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <div className="space-y-3">
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  About Us
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Our Products
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Customer Reviews
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Blog
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Careers
                </a>
              </div>
            </div>

            {/* Customer Service */}
            <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h4 className="text-lg font-semibold text-white">Customer Service</h4>
              <div className="space-y-3">
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Help Center
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Shipping Info
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Returns & Exchanges
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Size Guide
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">
                  Track Your Order
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <h4 className="text-lg font-semibold text-white">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-white/70">
                  <Mail className="w-4 h-4 text-accent-400" />
                  <span className="text-sm">support@salessavvy.com</span>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <Phone className="w-4 h-4 text-accent-400" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-start space-x-3 text-white/70">
                  <MapPin className="w-4 h-4 text-accent-400 mt-0.5" />
                  <span className="text-sm">123 Shopping Street<br />Commerce City, CC 12345</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="glass-effect backdrop-blur-lg border-t border-white/10 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-2 text-white/60 text-sm">
              <span>© {currentYear} SalesSavvy. All rights reserved.</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500"></div>
    </footer>
  );
}
