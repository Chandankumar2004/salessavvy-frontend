import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ShoppingBag, LogOut, Settings, ChevronDown, Sparkles } from 'lucide-react';
import useravatar from './useravatar.png';
import './assets/styles.css';

export function ProfileDropdown({ username }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:9090/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });

      if (response.ok) {
        console.log('User successfully logged out');
        navigate('/');
      } else {
        console.error('Failed to log out');
      }
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOrdersClick = () => {
    navigate('/orders');
    setIsOpen(false);
  };

  const handleProfileClick = () => {
    // Navigate to profile page or show profile modal
    console.log('Profile clicked');
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Button */}
      <button 
        className="flex items-center space-x-3 p-2 rounded-xl glass-effect hover:bg-white/20 transition-all duration-300 hover:scale-105 group"
        onClick={toggleDropdown}
      >
        {/* Avatar */}
        <div className="relative">
          <img
            src={useravatar}
            alt="User Avatar"
            className="w-8 h-8 rounded-full border-2 border-white/30 group-hover:border-white/60 transition-colors duration-300"
            onError={(e) => { e.target.src = 'fallback-logo.png'; }}
          />
          {/* Online indicator */}
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
        </div>

        {/* Username */}
        <div className="hidden sm:block text-left">
          <p className="text-white font-medium text-sm">
            {username || 'Guest'}
          </p>
          <p className="text-white/60 text-xs">
            Welcome back!
          </p>
        </div>

        {/* Dropdown Arrow */}
        <ChevronDown 
          className={`w-4 h-4 text-white/60 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 glass-card animate-fade-in-down origin-top-right">
          {/* Header */}
          <div className="px-4 py-3 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <img
                src={useravatar}
                alt="User Avatar"
                className="w-10 h-10 rounded-full border-2 border-white/30"
                onError={(e) => { e.target.src = 'fallback-logo.png'; }}
              />
              <div>
                <p className="text-white font-semibold text-sm">
                  {username || 'Guest'}
                </p>
                <p className="text-white/60 text-xs">
                  Customer Account
                </p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button
              onClick={handleProfileClick}
              className="w-full flex items-center space-x-3 px-4 py-3 text-white/90 hover:bg-white/10 transition-colors duration-200 group"
            >
              <User className="w-4 h-4 group-hover:text-primary-300 transition-colors duration-200" />
              <span className="text-sm">Profile Settings</span>
              <Sparkles className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </button>

            <button
              onClick={handleOrdersClick}
              className="w-full flex items-center space-x-3 px-4 py-3 text-white/90 hover:bg-white/10 transition-colors duration-200 group"
            >
              <ShoppingBag className="w-4 h-4 group-hover:text-accent-300 transition-colors duration-200" />
              <span className="text-sm">My Orders</span>
              <div className="ml-auto w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
            </button>

            <div className="border-t border-white/10 my-2"></div>

            <button
              onClick={handleLogout}
              disabled={isLoading}
              className="w-full flex items-center space-x-3 px-4 py-3 text-red-300 hover:bg-red-500/20 transition-colors duration-200 group disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-4 h-4 border border-red-300/30 border-t-red-300 rounded-full animate-spin"></div>
              ) : (
                <LogOut className="w-4 h-4 group-hover:text-red-200 transition-colors duration-200" />
              )}
              <span className="text-sm">
                {isLoading ? 'Signing out...' : 'Sign Out'}
              </span>
            </button>
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-white/10">
            <p className="text-white/40 text-xs text-center">
              SalesSavvy v1.0
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
