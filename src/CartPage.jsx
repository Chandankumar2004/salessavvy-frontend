import React, { useEffect, useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useNavigate } from "react-router-dom";
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowLeft, 
  CreditCard, 
  Shield, 
  Truck, 
  Sparkles,
  Heart,
  Star,
  Package,
  Clock,
  CheckCircle
} from "lucide-react";
import Button from "./components/Button";
import Card from "./components/Card";
import LoadingSpinner from "./components/LoadingSpinner";
import InteractiveBackground, { GradientBackground, FloatingShapes } from "./components/InteractiveBackground";
import { useNotificationContext } from "./components/Notification";
import "./assets/styles.css";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [overallPrice, setOverallPrice] = useState(0);
  const [username, setUsername] = useState("");
  const [subtotal, setSubtotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const { addNotification } = useNotificationContext();

  // Fetch cart items on component load
  useEffect(() => {
    const fetchCartItems = async () => {
      setIsLoading(true);
      try {
        const response = await fetch("http://localhost:9090/api/cart/items", {
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to fetch cart items");
        const data = await response.json();

        setCartItems(
          data?.cart?.products.map((item) => ({
            ...item,
            total_price: parseFloat(item.total_price).toFixed(2),
            price_per_unit: parseFloat(item.price_per_unit).toFixed(2),
          })) || []
        );
        setOverallPrice(parseFloat(data?.cart?.overall_total_price || 0).toFixed(2));
        setUsername(data?.username || "");
      } catch (error) {
        console.error("Error fetching cart items:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCartItems();
  }, []);

  // Calculate subtotal whenever cart items change
  useEffect(() => {
    const total = cartItems
      .reduce((total, item) => total + parseFloat(item.total_price), 0)
      .toFixed(2);
    setSubtotal(total);
  }, [cartItems]);

  // Remove item from the cart
  const handleRemoveItem = async (productId) => {
    try {
      const response = await fetch("http://localhost:9090/api/cart/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, productId }),
      });
      if (response.status === 204) {
        setCartItems((prevItems) => prevItems.filter((item) => item.product_id !== productId));
        addNotification({
          type: 'success',
          title: 'Item Removed',
          message: 'Product has been removed from your cart',
          duration: 3000
        });
      } else throw new Error("Failed to remove item");
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  // Update quantity of an item
  const handleQuantityChange = async (productId, newQuantity) => {
    try {
      if (newQuantity <= 0) {
        handleRemoveItem(productId);
        return;
      }
      const response = await fetch("http://localhost:9090/api/cart/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, productId, quantity: newQuantity }),
      });
      if (response.ok) {
        setCartItems((prevItems) =>
          prevItems.map((item) =>
            item.product_id === productId
              ? {
                  ...item,
                  quantity: newQuantity,
                  total_price: (item.price_per_unit * newQuantity).toFixed(2),
                }
              : item
          )
        );
        addNotification({
          type: 'success',
          title: 'Quantity Updated',
          message: 'Item quantity has been updated',
          duration: 2000
        });
      } else throw new Error("Failed to update quantity");
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  // Razorpay integration for payment
  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      const requestBody = {
        totalAmount: subtotal,
        cartItems: cartItems.map((item) => ({
          productId: item.product_id,
          quantity: item.quantity,
          price: item.price_per_unit,
        })),
      };

      const response = await fetch("http://localhost:9090/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) throw new Error(await response.text());
      const razorpayOrderId = await response.text();

      const options = {
        key: "rzp_test_LqWBBDbgwot5lh",
        amount: subtotal * 100,
        currency: "INR",
        name: "SalesSavvy",
        description: "Test Transaction",
        order_id: razorpayOrderId,
        handler: async function (response) {
          try {
            const verifyResponse = await fetch("http://localhost:9090/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });
            const result = await verifyResponse.text();
            if (verifyResponse.ok) {
              alert("Payment verified successfully!");
              navigate("/customerhome");
            } else {
              alert("Payment verification failed: " + result);
            }
          } catch (error) {
            console.error("Error verifying payment:", error);
            alert("Payment verification failed. Please try again.");
          }
        },
        prefill: {
          name: username,
          email: "test@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      alert("Payment failed. Please try again.");
      console.error("Error during checkout:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const totalProducts = () => cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const shipping = (5.0 * 74).toFixed(2);

  if (isLoading) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <GradientBackground variant="customer" />
        <FloatingShapes />
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <LoadingSpinner size="xl" variant="white" text="Loading your cart..." />
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <GradientBackground variant="customer" />
        <InteractiveBackground variant="customer" intensity="medium" />
        <FloatingShapes />

        <Header cartCount={0} username={username} />
        
        <div className="relative z-10 flex flex-col items-center justify-center py-20 text-center">
          <Card variant="glass" className="p-12 max-w-lg mx-auto animate-fade-in-up">
            <div className="w-32 h-32 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mb-8 animate-bounce-in mx-auto">
              <ShoppingCart className="w-16 h-16 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4 font-display">Your Cart is Empty</h2>
            <p className="text-white/80 text-lg mb-8">
              Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
            </p>
            <Button
              onClick={() => navigate('/customerhome')}
              variant="primary"
              size="lg"
              icon={<ShoppingCart className="w-5 h-5" />}
              iconPosition="left"
              className="group"
            >
              Start Shopping
            </Button>
          </Card>
        </div>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <GradientBackground variant="customer" />
      <InteractiveBackground variant="customer" intensity="medium" />
      <FloatingShapes />

      <Header cartCount={totalProducts()} username={username} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <Button
            onClick={() => navigate('/customerhome')}
            variant="ghost"
            size="sm"
            icon={<ArrowLeft className="w-4 h-4" />}
            className="text-white/80 hover:text-white mb-4"
          >
            Continue Shopping
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 font-display">Shopping Cart</h1>
              <p className="text-white/80 text-lg">
                You have {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>
            <div className="hidden sm:flex items-center space-x-2 text-white/60">
              <Shield className="w-4 h-4" />
              <span className="text-sm">Secure Checkout</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <Card
                key={item.product_id}
                variant="glass"
                className="p-6 animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-6">
                  {/* Product Image */}
                  <div className="relative">
                    <img
                      src={item.image_url || "https://via.placeholder.com/120x120?text=No+Image"}
                      alt={item.name}
                      className="w-28 h-28 object-cover rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center shadow-lg">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2 mb-2">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                      {item.description}
                    </p>
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl font-bold text-gradient">
                        ₹{item.price_per_unit}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        ₹{Math.round(item.price_per_unit * 1.2)}
                      </span>
                      <span className="text-xs text-green-600 font-semibold bg-green-100 px-3 py-1 rounded-full">
                        20% OFF
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-center space-y-4">
                    <div className="flex items-center space-x-3">
                      <Button
                        onClick={() => handleQuantityChange(item.product_id, item.quantity - 1)}
                        variant="ghost"
                        size="sm"
                        className="w-10 h-10 p-0"
                        icon={<Minus className="w-4 h-4" />}
                      />
                      <span className="w-16 text-center font-bold text-gray-800 text-lg">
                        {item.quantity}
                      </span>
                      <Button
                        onClick={() => handleQuantityChange(item.product_id, item.quantity + 1)}
                        variant="ghost"
                        size="sm"
                        className="w-10 h-10 p-0"
                        icon={<Plus className="w-4 h-4" />}
                      />
                    </div>
                    
                    <div className="text-right">
                      <div className="text-xl font-bold text-gray-800">
                        ₹{item.total_price}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.quantity} × ₹{item.price_per_unit}
                      </div>
                    </div>

                    {/* Remove Button */}
                    <Button
                      onClick={() => handleRemoveItem(item.product_id)}
                      variant="danger"
                      size="sm"
                      className="w-10 h-10 p-0"
                      icon={<Trash2 className="w-4 h-4" />}
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card variant="glass" className="p-6 sticky top-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <CreditCard className="w-6 h-6 mr-3 text-primary-500" />
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Subtotal ({totalProducts()} items)</span>
                  <span className="font-semibold text-gray-800">₹{subtotal}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 flex items-center">
                    <Truck className="w-4 h-4 mr-2" />
                    Shipping
                  </span>
                  <span className="font-semibold text-gray-800">₹{shipping}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Discount</span>
                  <span className="font-semibold text-green-600">-₹{Math.round(parseFloat(subtotal) * 0.2).toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total</span>
                    <span className="text-gradient">₹{(parseFloat(subtotal) + parseFloat(shipping) - Math.round(parseFloat(subtotal) * 0.2)).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                disabled={isProcessing}
                loading={isProcessing}
                variant="primary"
                size="lg"
                className="w-full"
                icon={<CreditCard className="w-5 h-5" />}
                iconPosition="left"
              >
                {isProcessing ? "Processing..." : "Proceed to Checkout"}
              </Button>

              {/* Security badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
                  <div className="flex items-center justify-center">
                    <Shield className="w-4 h-4 mr-1" />
                    Secure Payment
                  </div>
                  <div className="flex items-center justify-center">
                    <Truck className="w-4 h-4 mr-1" />
                    Free Shipping
                  </div>
                  <div className="flex items-center justify-center">
                    <Package className="w-4 h-4 mr-1" />
                    Fast Delivery
                  </div>
                  <div className="flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Quality Assured
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CartPage;