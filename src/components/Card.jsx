import React from 'react';

const Card = ({
  children,
  variant = 'default',
  hover = true,
  className = '',
  onClick,
  ...props
}) => {
  const baseClasses = 'rounded-2xl transition-all duration-300';
  
  const variants = {
    default: 'bg-white/90 backdrop-blur-sm border border-white/20 shadow-lg',
    glass: 'glass-card',
    glassEffect: 'glass-effect',
    neumorphism: 'neumorphism',
    admin: 'bg-white/95 backdrop-blur-sm border border-white/30 shadow-xl',
    product: 'bg-white/90 backdrop-blur-sm border border-white/20 shadow-lg',
    notification: 'bg-white/95 backdrop-blur-md border border-white/30 shadow-2xl'
  };

  const hoverClasses = hover ? 'hover:shadow-2xl hover:scale-105 hover:-translate-y-2' : '';
  const clickableClasses = onClick ? 'cursor-pointer' : '';

  const cardClasses = `${baseClasses} ${variants[variant]} ${hoverClasses} ${clickableClasses} ${className}`;

  return (
    <div
      className={cardClasses}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`p-6 pb-4 ${className}`} {...props}>
    {children}
  </div>
);

const CardContent = ({ children, className = '', ...props }) => (
  <div className={`p-6 ${className}`} {...props}>
    {children}
  </div>
);

const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`p-6 pt-4 ${className}`} {...props}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;
