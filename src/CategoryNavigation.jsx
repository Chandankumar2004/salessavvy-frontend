import React, { useState } from 'react';
import { Shirt, Zap, Smartphone, Headphones, Watch, Sparkles } from 'lucide-react';
import './assets/styles.css';

export function CategoryNavigation({ onCategoryClick }) {
  const [activeCategory, setActiveCategory] = useState('Shirts');
  
  const categories = [
    { name: 'Shirts', icon: Shirt, color: 'from-blue-500 to-blue-600' },
    { name: 'Pants', icon: Zap, color: 'from-green-500 to-green-600' },
    { name: 'Accessories', icon: Watch, color: 'from-purple-500 to-purple-600' },
    { name: 'Mobiles', icon: Smartphone, color: 'from-orange-500 to-orange-600' },
    { name: 'Mobile Accessories', icon: Headphones, color: 'from-pink-500 to-pink-600' },
  ];

  const handleCategoryClick = (category) => {
    setActiveCategory(category.name);
    onCategoryClick(category.name);
  };

  return (
    <nav className="glass-effect backdrop-blur-lg border-b border-white/20 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center space-x-2 overflow-x-auto scrollbar-hide">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.name;
            
            return (
              <button
                key={index}
                onClick={() => handleCategoryClick(category)}
                className={`group relative flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300 hover:scale-105 ${
                  isActive
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg transform scale-105`
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className={`p-2 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'bg-white/20' 
                    : 'bg-white/10 group-hover:bg-white/20'
                }`}>
                  <Icon className={`w-4 h-4 transition-transform duration-300 ${
                    isActive ? 'scale-110' : 'group-hover:scale-110'
                  }`} />
                </div>

                {/* Category Name */}
                <span className="font-medium text-sm whitespace-nowrap">
                  {category.name}
                </span>

                {/* Active indicator */}
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                )}

                {/* Hover sparkle effect */}
                <div className={`absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : ''
                }`}>
                  <Sparkles className="w-3 h-3 text-white animate-pulse" />
                </div>

                {/* Glow effect for active category */}
                {isActive && (
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${category.color} opacity-20 blur-sm -z-10`}></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Decorative elements */}
        <div className="flex items-center justify-center mt-4 space-x-2">
          <div className="w-1 h-1 bg-white/40 rounded-full animate-ping"></div>
          <div className="w-1 h-1 bg-white/60 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
          <div className="w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    </nav>
  );
}
