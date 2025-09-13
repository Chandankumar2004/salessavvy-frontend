import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import logo from './logo.png';
import './assets/styles.css';

export default function Logo() {
  const navigate = useNavigate();

  return (
    <div 
      className="flex items-center space-x-3 cursor-pointer group hover:scale-105 transition-transform duration-300"
      onClick={() => navigate('/customerhome')}
    >
      <div className="relative">
        <img
          src={logo}
          alt="SalesSavvy Logo"
          className="w-12 h-12 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
          onError={(e) => { e.target.src = 'fallback-logo.png'; }}
        />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-accent-400 to-accent-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles className="w-2 h-2 text-white" />
        </div>
      </div>
      <div className="hidden sm:block">
        <h1 className="text-xl font-bold text-white font-display group-hover:text-accent-200 transition-colors duration-300">
          SalesSavvy
        </h1>
        <p className="text-xs text-white/70 -mt-1 group-hover:text-white/90 transition-colors duration-300">
          Your Shopping Paradise
        </p>
      </div>
    </div>
  );
}
