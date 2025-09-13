import React, { useEffect, useRef } from 'react';

const InteractiveBackground = ({ 
  variant = 'default',
  intensity = 'medium',
  className = '',
  ...props 
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  const variants = {
    default: {
      colors: ['#667eea', '#764ba2', '#f093fb', '#f5576c'],
      particleCount: 50,
      speed: 0.5
    },
    login: {
      colors: ['#0ea5e9', '#3b82f6', '#8b5cf6', '#ec4899'],
      particleCount: 60,
      speed: 0.3
    },
    admin: {
      colors: ['#10b981', '#059669', '#047857', '#065f46'],
      particleCount: 40,
      speed: 0.4
    },
    customer: {
      colors: ['#f59e0b', '#f97316', '#ef4444', '#ec4899'],
      particleCount: 70,
      speed: 0.6
    }
  };

  const intensities = {
    low: { opacity: 0.1, size: 1, speed: 0.2 },
    medium: { opacity: 0.15, size: 2, speed: 0.5 },
    high: { opacity: 0.25, size: 3, speed: 0.8 }
  };

  const config = variants[variant];
  const intensityConfig = intensities[intensity];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * intensityConfig.speed,
      vy: (Math.random() - 0.5) * intensityConfig.speed,
      size: Math.random() * intensityConfig.size + 1,
      color: config.colors[Math.floor(Math.random() * config.colors.length)],
      opacity: Math.random() * intensityConfig.opacity + 0.1
    });

    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < config.particleCount; i++) {
        particlesRef.current.push(createParticle());
      }
    };

    const updateParticles = () => {
      particlesRef.current.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Mouse interaction
        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const force = (100 - distance) / 100;
          particle.vx += (dx / distance) * force * 0.01;
          particle.vy += (dy / distance) * force * 0.01;
        }

        // Boundary check
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Keep particles in bounds
        particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y));
      });
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color + Math.floor(particle.opacity * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });

      // Draw connections
      particlesRef.current.forEach((particle, i) => {
        particlesRef.current.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = particle.color + Math.floor((1 - distance / 120) * 50).toString(16).padStart(2, '0');
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
    };

    const animate = () => {
      updateParticles();
      drawParticles();
      animationId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleResize = () => {
      resizeCanvas();
      initParticles();
    };

    // Initialize
    resizeCanvas();
    initParticles();
    animate();

    // Event listeners
    canvas.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [variant, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      {...props}
    />
  );
};

// Static background variants
export const GradientBackground = ({ 
  variant = 'default',
  className = '',
  ...props 
}) => {
  const gradients = {
    default: 'from-primary-500 via-secondary-500 to-accent-500',
    login: 'from-blue-600 via-purple-600 to-indigo-800',
    admin: 'from-green-600 via-emerald-600 to-teal-700',
    customer: 'from-orange-500 via-red-500 to-pink-600',
    success: 'from-green-500 via-emerald-500 to-teal-600',
    error: 'from-red-500 via-pink-500 to-rose-600'
  };

  return (
    <div 
      className={`absolute inset-0 bg-gradient-to-br ${gradients[variant]} ${className}`}
      {...props}
    />
  );
};

export const FloatingShapes = ({ className = '', ...props }) => (
  <div className={`absolute inset-0 overflow-hidden ${className}`} {...props}>
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-slow"></div>
    <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
    <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-pink-400/20 to-rose-400/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
  </div>
);

export default InteractiveBackground;
