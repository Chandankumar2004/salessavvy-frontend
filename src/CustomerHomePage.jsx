import React, { useState, useEffect } from 'react';
import { CategoryNavigation } from './CategoryNavigation';
import { ProductList } from './ProductList';
import { Footer } from './Footer';
import { Header } from './Header';
import { Sparkles, TrendingUp, Star, Zap, ShoppingBag, Users, Award, Clock } from 'lucide-react';
import InteractiveBackground, { GradientBackground, FloatingShapes } from './components/InteractiveBackground';
import { useNotificationContext } from './components/Notification';
import LoadingSpinner from './components/LoadingSpinner';
import Card from './components/Card';
import './assets/styles.css';

export default function CustomerHomePage() {
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [username, setUsername] = useState('');
  const [cartError, setCartError] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const { addNotification } = useNotificationContext();

  useEffect(() => {
    fetchProducts();
    if (username) {
      fetchCartCount();
    }
  }, [username]);

  const fetchProducts = async (category = '') => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `http://localhost:9090/api/products${category ? `?category=${category}` : '?category=Shirts'}`, 
        { credentials: 'include' }
      );
      const data = await response.json();
      if(data) { 
        setUsername(data.user?.name || 'Guest');
        setProducts(data.products || []);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCartCount = async () => {
    setIsCartLoading(true);
    try {
      const response = await fetch(`http://localhost:9090/api/cart/items/count?username=${username}`, {
        credentials: 'include',
      });
      const count = await response.json();
      setCartCount(count);
      setCartError(false);
    } catch (error) {
      console.error('Error fetching cart count:', error);
      setCartError(true);
    } finally {
      setIsCartLoading(false);
    }
  };

  const handleCategoryClick = (category) => {
    fetchProducts(category);
  };

  const handleAddToCart = async (productId) => {
    if (!username) {
      console.error('Username is required to add items to the cart');
      return;
    }
    try {
      const response = await fetch('http://localhost:9090/api/cart/add', {
        credentials: 'include',
        method: 'POST',
        body: JSON.stringify({ username, productId }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        fetchCartCount();
        addNotification({
          type: 'success',
          title: 'Added to Cart!',
          message: 'Product has been added to your cart',
          duration: 3000
        });
      } else {
        console.error('Failed to add product to cart');
        addNotification({
          type: 'error',
          title: 'Failed to Add',
          message: 'Could not add product to cart. Please try again.',
          duration: 5000
        });
      }
    } catch (error) {
      console.error('Error adding product to cart:', error);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 3D Interactive Background */}
      <GradientBackground variant="customer" />
      <InteractiveBackground variant="customer" intensity="high" />
      <FloatingShapes />

      {/* Header */}
      <Header
        cartCount={isCartLoading ? '...' : cartError ? 'Error' : cartCount}
        username={username}
      />

      {/* Navigation */}
      <CategoryNavigation onCategoryClick={handleCategoryClick} />

      {/* Hero Section */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 font-display">
              Welcome to{' '}
              <span className="text-gradient bg-gradient-to-r from-accent-400 to-accent-300 bg-clip-text text-transparent">
                SalesSavvy
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed">
              Discover amazing products with unbeatable prices and exceptional quality. 
              Your shopping paradise awaits!
            </p>
            
            {/* Enhanced Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
              <Card variant="glass" className="p-6 text-center animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">1000+</div>
                <div className="text-white/80 text-sm font-medium">Happy Customers</div>
              </Card>
              
              <Card variant="glass" className="p-6 text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">4.9</div>
                <div className="text-white/80 text-sm font-medium">Average Rating</div>
              </Card>
              
              <Card variant="glass" className="p-6 text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">24/7</div>
                <div className="text-white/80 text-sm font-medium">Support</div>
              </Card>
              
              <Card variant="glass" className="p-6 text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">500+</div>
                <div className="text-white/80 text-sm font-medium">Products</div>
              </Card>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <button className="px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-bold rounded-2xl shadow-2xl hover:shadow-glow transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 group">
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>Start Shopping</span>
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
              </button>
              
              <button className="px-8 py-4 glass-effect text-white font-semibold rounded-2xl hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 group">
                <Clock className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>View Deals</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="relative z-10 pb-20">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <LoadingSpinner size="xl" variant="white" text="Loading amazing products..." />
          </div>
        ) : (
          <ProductList products={products} onAddToCart={handleAddToCart} />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Enhanced Floating action button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-full shadow-2xl hover:shadow-glow transform hover:scale-110 transition-all duration-300 flex items-center justify-center group relative overflow-hidden">
          <Sparkles className="w-7 h-7 group-hover:rotate-12 transition-transform duration-300" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </button>
      </div>
    </div>
  );
}
