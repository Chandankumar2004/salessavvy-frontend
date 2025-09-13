import React, { forwardRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = forwardRef(({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  success,
  disabled = false,
  required = false,
  icon,
  iconPosition = 'left',
  showPasswordToggle = false,
  className = '',
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  const baseClasses = 'w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const stateClasses = error 
    ? 'border-red-500 focus:border-red-500 focus:ring-red-400 bg-red-50/50' 
    : success 
    ? 'border-green-500 focus:border-green-500 focus:ring-green-400 bg-green-50/50'
    : isFocused
    ? 'border-primary-500 focus:border-primary-500 focus:ring-primary-400 bg-white/20'
    : 'border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/15';

  const inputClasses = `${baseClasses} ${stateClasses} ${className}`;

  const iconPadding = icon && iconPosition === 'left' ? 'pl-12' : '';
  const passwordPadding = showPasswordToggle ? 'pr-12' : '';
  const finalPadding = `${iconPadding} ${passwordPadding}`.trim();

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-semibold text-white/95">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative group">
        {/* Left Icon */}
        {icon && iconPosition === 'left' && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <div className={`w-5 h-5 transition-colors duration-300 ${
              error ? 'text-red-400' : 
              success ? 'text-green-400' : 
              isFocused ? 'text-primary-400' : 'text-white/70'
            }`}>
              {icon}
            </div>
          </div>
        )}

        {/* Input Field */}
        <input
          ref={ref}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`${inputClasses} ${finalPadding} text-white placeholder-white/60`}
          {...props}
        />

        {/* Right Icon or Password Toggle */}
        {(icon && iconPosition === 'right') || showPasswordToggle ? (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
            {showPasswordToggle ? (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-white/60 hover:text-white/80 transition-colors duration-200 group/eye"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 group-hover/eye:scale-110 transition-transform duration-200" />
                ) : (
                  <Eye className="w-5 h-5 group-hover/eye:scale-110 transition-transform duration-200" />
                )}
              </button>
            ) : (
              <div className={`w-5 h-5 transition-colors duration-300 ${
                error ? 'text-red-400' : 
                success ? 'text-green-400' : 
                isFocused ? 'text-primary-400' : 'text-white/70'
              }`}>
                {icon}
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-red-400 text-sm animate-fade-in">
          {error}
        </p>
      )}

      {/* Success Message */}
      {success && (
        <p className="text-green-400 text-sm animate-fade-in">
          {success}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
