import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, User, Lock, LogIn, Sparkles, Shield } from "lucide-react";
import Button from "./components/Button";
import Input from "./components/Input";
import Card from "./components/Card";
import InteractiveBackground, { GradientBackground, FloatingShapes } from "./components/InteractiveBackground";
import { useNotificationContext } from "./components/Notification";
import "./assets/styles.css";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { addNotification } = useNotificationContext();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:9090/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        addNotification({
          type: 'success',
          title: 'Welcome back!',
          message: `Successfully logged in as ${data.role}`,
          duration: 3000
        });
        
        if (data.role === "CUSTOMER") {
          navigate("/customerhome");
        } else if (data.role === "ADMIN") {
          navigate("/admindashboard");
        } else {
          navigate("/");
        }
      } else {
        const errorMessage =
          data.error || "Something went wrong. Please try again.";
        throw new Error(errorMessage);
      }
    } catch (err) {
      const errorMessage = err.message || "Unexpected error occurred";
      setError(errorMessage);
      addNotification({
        type: 'error',
        title: 'Login Failed',
        message: errorMessage,
        duration: 5000
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 3D Interactive Background */}
      <GradientBackground variant="login" />
      <InteractiveBackground variant="login" intensity="medium" />
      <FloatingShapes />

      {/* Main content - Perfectly centered */}
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="relative z-10 w-full max-w-md mx-auto">
          <Card 
            variant="glass" 
            className="p-8 animate-fade-in-up hover:shadow-2xl transition-all duration-500 hover:scale-105"
          >
            {/* Header */}
            <Card.Header className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl mb-6 animate-bounce-in shadow-lg">
                <LogIn className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-3 font-display">
                Welcome Back
              </h1>
              <p className="text-white/90 text-lg mb-2">
                Sign in to your SalesSavvy account
              </p>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto"></div>
            </Card.Header>

            {/* Error message */}
            {error && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-200 text-sm animate-fade-in">
                {error}
              </div>
            )}

            {/* Form */}
            <Card.Content>
              <form onSubmit={handleSignIn} className="space-y-6">
                {/* Username field */}
                <Input
                  label="Username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                  icon={<User className="w-5 h-5" />}
                  error={error}
                  className="hover:shadow-lg transition-all duration-300"
                />

                {/* Password field */}
                <Input
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  icon={<Lock className="w-5 h-5" />}
                  showPasswordToggle={true}
                  error={error}
                  className="hover:shadow-lg transition-all duration-300"
                />

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={isLoading}
                  disabled={isLoading}
                  icon={<LogIn className="w-6 h-6" />}
                  iconPosition="left"
                  className="w-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  {isLoading ? "Signing In..." : "Sign In"}
                </Button>
              </form>
            </Card.Content>

            {/* Footer */}
            <Card.Footer className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-8 h-px bg-white/30"></div>
                <span className="text-white/60 text-sm">or</span>
                <div className="w-8 h-px bg-white/30"></div>
              </div>
              
              <p className="text-white/90 text-base">
                Don't have an account?{" "}
                <button
                  onClick={() => navigate('/register')}
                  className="text-white font-bold hover:text-blue-300 transition-colors duration-300 hover:underline text-lg"
                >
                  Sign up here
                </button>
              </p>
              
              <div className="pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/admin')}
                  icon={<Shield className="w-4 h-4" />}
                  className="text-white/70 hover:text-white/90"
                >
                  Admin Login
                </Button>
              </div>
            </Card.Footer>
          </Card>
        </div>
      </div>
    </div>
  );
}
