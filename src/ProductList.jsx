
import React, { useState } from 'react';
import { ShoppingCart, Heart, Eye, Star, Sparkles, Zap, TrendingUp, Clock, Shield } from 'lucide-react';
import Card from './components/Card';
import Button from './components/Button';
import LoadingSpinner from './components/LoadingSpinner';
import './assets/styles.css';

export function ProductList({ products, onAddToCart }) {
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [addingToCart, setAddingToCart] = useState(null);

  const handleAddToCart = async (productId) => {
    setAddingToCart(productId);
    try {
      await onAddToCart(productId);
    } finally {
      setAddingToCart(null);
    }
  };

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Card variant="glass" className="p-12 max-w-md mx-auto animate-fade-in-up">
          <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mb-6 animate-bounce-in mx-auto">
            <ShoppingCart className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 font-display">
            No Products Available
          </h3>
          <p className="text-white/80 text-lg mb-6">
            Check back later for amazing products!
          </p>
          <div className="flex space-x-2 justify-center">
            <div className="w-2 h-2 bg-white/40 rounded-full animate-ping"></div>
            <div className="w-2 h-2 bg-white/60 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-2 h-2 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <Card
            key={product.product_id}
            variant="product"
            className="group animate-fade-in-up relative overflow-hidden"
            style={{ animationDelay: `${index * 0.1}s` }}
            onMouseEnter={() => setHoveredProduct(product.product_id)}
            onMouseLeave={() => setHoveredProduct(null)}
          >
            {/* Product Image Container */}
            <div className="relative overflow-hidden rounded-2xl mb-6 bg-gradient-to-br from-neutral-100 to-neutral-200">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                }}
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-4 left-4 right-4 flex space-x-2">
                  <Button
                    variant="glass"
                    size="sm"
                    className="flex-1"
                    icon={<Eye className="w-4 h-4" />}
                  >
                    Quick View
                  </Button>
                  <Button
                    variant="glass"
                    size="sm"
                    className="p-2"
                    icon={<Heart className="w-4 h-4" />}
                  />
                </div>
              </div>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col space-y-2">
                <div className="bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  New
                </div>
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  20% OFF
                </div>
              </div>

              {/* Rating */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-2 flex items-center space-x-1 shadow-lg">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-bold text-gray-800">4.8</span>
              </div>

              {/* Features */}
              <div className="absolute bottom-4 right-4 flex space-x-2">
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  <Shield className="w-4 h-4 text-green-600" />
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  <Clock className="w-4 h-4 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-4">
              {/* Product Name */}
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2">
                {product.name}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm line-clamp-3 group-hover:text-gray-700 transition-colors duration-300">
                {product.description}
              </p>

              {/* Price Section */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl font-bold text-gradient">
                      ₹{product.price}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      ₹{Math.round(product.price * 1.2)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-semibold">Trending</span>
                  </div>
                </div>
                
                {/* Savings */}
                <div className="text-sm text-green-600 font-semibold">
                  You save ₹{Math.round(product.price * 0.2)}
                </div>
              </div>

              {/* Add to Cart Button */}
              <Button
                onClick={() => handleAddToCart(product.product_id)}
                disabled={addingToCart === product.product_id}
                loading={addingToCart === product.product_id}
                variant="primary"
                size="lg"
                className="w-full"
                icon={<ShoppingCart className="w-5 h-5" />}
                iconPosition="left"
              >
                {addingToCart === product.product_id ? "Adding..." : "Add to Cart"}
              </Button>
            </div>

            {/* Hover glow effect */}
            {hoveredProduct === product.product_id && (
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500/20 to-secondary-500/20 blur-xl -z-10 scale-110"></div>
            )}
          </Card>
        ))}
      </div>

      {/* Enhanced Loading indicator */}
      <div className="flex justify-center mt-12">
        <Card variant="glass" className="p-6">
          <div className="flex items-center space-x-3 text-white/80">
            <Zap className="w-5 h-5 animate-pulse text-accent-400" />
            <span className="text-sm font-medium">More amazing products loading...</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-accent-400 rounded-full animate-ping"></div>
              <div className="w-2 h-2 bg-accent-500 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-accent-400 rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}