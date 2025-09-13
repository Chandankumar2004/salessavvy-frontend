import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, ArrowLeft, Sparkles, CheckCircle, Eye, EyeOff } from 'lucide-react';
import Button from './components/Button';
import Input from './components/Input';
import Card from './components/Card';
import InteractiveBackground, { GradientBackground, FloatingShapes } from './components/InteractiveBackground';
import { useNotificationContext } from './components/Notification';
import './assets/styles.css';

export default function RegistrationPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { addNotification } = useNotificationContext();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:9090/api/users/register', {
        method: 'POST', 
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password, role }),
      });
      
      const data = await response.json();

      if (response.ok) {
        console.log('User registered successfully:', data);
        addNotification({
          type: 'success',
          title: 'Account Created!',
          message: 'Your account has been created successfully. Redirecting to login...',
          duration: 3000
        });
        // Show success message briefly before redirect
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        throw new Error(data.error || 'Registration failed');
      }
    } catch (err) {
      const errorMessage = err.message;
      setError(errorMessage);
      addNotification({
        type: 'error',
        title: 'Registration Failed',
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
      <GradientBackground variant="default" />
      <InteractiveBackground variant="default" intensity="high" />
      <FloatingShapes />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md mx-auto">
        <Card variant="glass" className="p-8 animate-fade-in-up">
          {/* Header */}
          <Card.Header className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-blue-600 rounded-3xl mb-6 animate-bounce-in shadow-lg">
              <UserPlus className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-3 font-display">
              Join SalesSavvy
            </h1>
            <p className="text-white/90 text-lg mb-2">
              Create your account and start shopping
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-full mx-auto"></div>
          </Card.Header>

          {/* Error message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-200 text-sm animate-fade-in">
              {error}
            </div>
          )}

          {/* Form */}
          <Card.Content>
            <form onSubmit={handleSignUp} className="space-y-6">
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
              />

              {/* Email field */}
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                icon={<Mail className="w-5 h-5" />}
                error={error}
              />

              {/* Password field */}
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
                icon={<Lock className="w-5 h-5" />}
                showPasswordToggle={true}
                error={error}
              />

              {/* Confirm Password field */}
              <Input
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                autoComplete="new-password"
                icon={<Lock className="w-5 h-5" />}
                showPasswordToggle={true}
                error={error}
              />

              {/* Role selection */}
              <div className="space-y-3">
                <label htmlFor="role" className="block text-sm font-semibold text-white/95">
                  Role
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-white/70 group-focus-within:text-green-400 transition-colors duration-300" />
                  </div>
                  <select
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                    className="w-full pl-12 pr-10 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-green-400 focus:border-green-400 focus:outline-none transition-all duration-300 hover:bg-white/15 appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="text-gray-800 bg-gray-100">Select your role</option>
                    <option value="CUSTOMER" className="text-gray-800 bg-gray-100">Customer</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={isLoading}
                disabled={isLoading}
                icon={<UserPlus className="w-6 h-6" />}
                iconPosition="left"
                className="w-full"
              >
                {isLoading ? "Creating Account..." : "Create Account"}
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
              Already have an account?{" "}
              <button
                onClick={() => navigate('/')}
                className="text-white font-bold hover:text-green-300 transition-colors duration-300 hover:underline text-lg"
              >
                Sign in here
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
