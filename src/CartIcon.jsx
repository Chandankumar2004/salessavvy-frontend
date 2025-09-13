import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Sparkles } from 'lucide-react';
import './assets/styles.css';

export function CartIcon({ count }) {
  const navigate = useNavigate();

  const handleCartClick = () => {
    navigate('/UserCartPage');
  };

  return (
    <div 
      className="relative group cursor-pointer p-3 rounded-xl glass-effect hover:bg-white/20 transition-all duration-300 hover:scale-110 hover:shadow-glow"
      onClick={handleCartClick}
    >
      {/* Cart Icon */}
      <div className="relative">
        <ShoppingCart className="w-6 h-6 text-white group-hover:text-accent-200 transition-colors duration-300" />
        
        {/* Animated sparkle effect */}
        <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles className="w-3 h-3 text-accent-300 animate-pulse" />
        </div>
      </div>

      {/* Cart Badge */}
      {count > 0 && (
        <div className="absolute -top-2 -right-2 min-w-[20px] h-5 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs font-bold rounded-full flex items-center justify-center px-1.5 shadow-lg animate-bounce-in">
          <span className="text-xs font-semibold">
            {count > 99 ? '99+' : count}
          </span>
        </div>
      )}

      {/* Loading state */}
      {count === '...' && (
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-white/30 rounded-full flex items-center justify-center">
          <div className="w-3 h-3 border border-white/50 border-t-white rounded-full animate-spin"></div>
        </div>
      )}

      {/* Error state */}
      {count === 'Error' && (
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">!</span>
        </div>
      )}

      {/* Hover tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-black/80 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        View Cart ({count} items)
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
      </div>
    </div>
  );
}
