import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Shield, LogIn, ArrowLeft, Sparkles, Crown, Settings, Database } from "lucide-react";
import Button from "./components/Button";
import Input from "./components/Input";
import Card from "./components/Card";
import InteractiveBackground, { GradientBackground, FloatingShapes } from "./components/InteractiveBackground";
import { useNotificationContext } from "./components/Notification";
import "./assets/styles.css";

export default function AdminLogin() {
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
        if (data.role === "ADMIN") {
          addNotification({
            type: 'success',
            title: 'Admin Access Granted',
            message: 'Welcome to the SalesSavvy Admin Panel',
            duration: 3000
          });
          navigate("/admindashboard");
        } else {
          setError("Access denied. Admin credentials required.");
          addNotification({
            type: 'error',
            title: 'Access Denied',
            message: 'Admin credentials required for this portal',
            duration: 5000
          });
        }
      } else {
        const errorMessage =
          data.error || "Invalid admin credentials. Please try again.";
        throw new Error(errorMessage);
      }
    } catch (err) {
      const errorMessage = err.message || "Unexpected error occurred";
      setError(errorMessage);
      addNotification({
        type: 'error',
        title: 'Authentication Failed',
        message: errorMessage,
        duration: 5000
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* 3D Interactive Background */}
      <GradientBackground variant="admin" />
      <InteractiveBackground variant="admin" intensity="medium" />
      <FloatingShapes />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md mx-auto">
        <Card variant="glass" className="p-8 animate-fade-in-up">
          {/* Header */}
          <Card.Header className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl mb-6 animate-bounce-in shadow-lg">
              <Crown className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-3 font-display">
              Admin Portal
            </h1>
            <p className="text-white/90 text-lg mb-2">
              Secure access to SalesSavvy administration
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full mx-auto"></div>
            
            {/* Admin features preview */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="glass-card p-3 text-center">
                <Database className="w-6 h-6 text-green-400 mx-auto mb-1" />
                <span className="text-xs text-white/80">Database</span>
              </div>
              <div className="glass-card p-3 text-center">
                <Settings className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                <span className="text-xs text-white/80">Settings</span>
              </div>
            </div>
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
                label="Admin Username"
                type="text"
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                icon={<Shield className="w-5 h-5" />}
                error={error}
              />

              {/* Password field */}
              <Input
                label="Admin Password"
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                icon={<Shield className="w-5 h-5" />}
                showPasswordToggle={true}
                error={error}
              />

              {/* Submit button */}
              <Button
                type="submit"
                variant="secondary"
                size="lg"
                loading={isLoading}
                disabled={isLoading}
                icon={<LogIn className="w-6 h-6" />}
                iconPosition="left"
                className="w-full"
              >
                {isLoading ? "Authenticating..." : "Access Admin Panel"}
              </Button>
            </form>
          </Card.Content>

          {/* Footer */}
          <Card.Footer className="text-center space-y-4">
            <p className="text-white/90 text-base">
              Not an admin?{" "}
              <button
                onClick={() => navigate('/')}
                className="text-white font-bold hover:text-purple-300 transition-colors duration-300 hover:underline text-lg"
              >
                User Login
              </button>
            </p>
            
            <div className="pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft className="w-4 h-4" />}
                className="text-white/70 hover:text-white/90"
              >
                Go Back
              </Button>
            </div>
          </Card.Footer>
        </Card>
      </div>
    </div>
  );
}
