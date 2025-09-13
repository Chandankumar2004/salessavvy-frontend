import React from 'react';

const LoadingSpinner = ({
  size = 'md',
  variant = 'primary',
  text,
  className = '',
  ...props
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  const variants = {
    primary: 'border-primary-500',
    secondary: 'border-secondary-500',
    accent: 'border-accent-500',
    white: 'border-white',
    gray: 'border-gray-500'
  };

  const spinnerClasses = `${sizes[size]} border-2 border-t-transparent rounded-full animate-spin ${variants[variant]} ${className}`;

  return (
    <div className="flex flex-col items-center justify-center space-y-3" {...props}>
      <div className={spinnerClasses} />
      {text && (
        <p className="text-sm text-gray-600 animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
};

export const LoadingDots = ({ className = '', ...props }) => (
  <div className={`flex space-x-1 ${className}`} {...props}>
    <div className="w-2 h-2 bg-primary-500 rounded-full animate-ping"></div>
    <div className="w-2 h-2 bg-primary-500 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
    <div className="w-2 h-2 bg-primary-500 rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
  </div>
);

export const LoadingSkeleton = ({ 
  width = 'w-full', 
  height = 'h-4', 
  className = '',
  ...props 
}) => (
  <div 
    className={`${width} ${height} bg-gray-200 rounded animate-pulse ${className}`} 
    {...props} 
  />
);

export const LoadingCard = ({ className = '', ...props }) => (
  <div className={`p-6 space-y-4 ${className}`} {...props}>
    <LoadingSkeleton height="h-6" width="w-3/4" />
    <LoadingSkeleton height="h-4" width="w-full" />
    <LoadingSkeleton height="h-4" width="w-1/2" />
    <div className="flex space-x-2">
      <LoadingSkeleton height="h-8" width="w-20" />
      <LoadingSkeleton height="h-8" width="w-24" />
    </div>
  </div>
);

export default LoadingSpinner;
