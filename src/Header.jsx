import React, { useState } from 'react';
import { CartIcon } from './CartIcon';
import { ProfileDropdown } from './ProfileDropdown';
import { ShoppingBag, Sparkles, Search, Menu, X, Bell, Heart } from 'lucide-react';
import Button from './components/Button';
import Card from './components/Card';
import './assets/styles.css';
import Logo from './Logo';

export function Header({ cartCount, username }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="header-glass sticky top-0 z-50 backdrop-blur-lg border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-3 animate-fade-in-left">
            <Logo />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-white font-display">
                SalesSavvy
              </h1>
              <p className="text-xs text-white/70 -mt-1">
                Your Shopping Paradise
              </p>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-white/60" />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-primary-400 focus:border-primary-400 focus:outline-none transition-all duration-300 hover:bg-white/15"
              />
            </div>
          </div>

          {/* Navigation Actions */}
          <div className="flex items-center space-x-2 animate-fade-in-right">
            {/* Search Button - Mobile */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-2"
              icon={<Search className="w-5 h-5" />}
            />

            {/* Wishlist */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:flex p-2 relative"
              icon={<Heart className="w-5 h-5" />}
            >
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </Button>

            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:flex p-2 relative"
              icon={<Bell className="w-5 h-5" />}
            >
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                2
              </span>
            </Button>

            {/* Cart Icon */}
            <div className="relative group">
              <CartIcon count={cartCount} />
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-accent-400 to-accent-500 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Profile Dropdown */}
            <ProfileDropdown username={username} />

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
              icon={isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            />

            {/* Decorative Element */}
            <div className="hidden lg:flex items-center space-x-2 text-white/60 ml-2">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <div className="w-1 h-1 bg-white/40 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden py-4 animate-fade-in-down">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-white/60" />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-primary-400 focus:border-primary-400 focus:outline-none transition-all duration-300"
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20 animate-fade-in-down">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  icon={<Heart className="w-4 h-4" />}
                >
                  Wishlist (3)
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  icon={<Bell className="w-4 h-4" />}
                >
                  Notifications (2)
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <Button variant="glass" size="sm" className="text-center">
                  Categories
                </Button>
                <Button variant="glass" size="sm" className="text-center">
                  Deals
                </Button>
                <Button variant="glass" size="sm" className="text-center">
                  New Arrivals
                </Button>
                <Button variant="glass" size="sm" className="text-center">
                  Best Sellers
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
