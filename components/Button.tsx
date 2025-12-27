import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'highlight';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  withArrow?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'highlight', 
  size = 'md', 
  fullWidth = false,
  withArrow = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-full focus:outline-none tracking-wide";
  
  const variants = {
    primary: "bg-takana-secondary text-white hover:bg-opacity-90 border border-gray-700",
    secondary: "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/10",
    outline: "border border-takana-highlight text-takana-highlight hover:bg-takana-highlight hover:text-takana-primary",
    highlight: "bg-takana-highlight text-takana-primary hover:bg-[#d4e060] hover:shadow-[0_0_20px_rgba(197,210,75,0.4)]",
  };

  const sizes = {
    sm: "px-5 py-2 text-xs uppercase",
    md: "px-8 py-3 text-sm uppercase",
    lg: "px-10 py-4 text-base uppercase",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
      {withArrow && <ArrowRight size={16} className="ml-2" />}
    </button>
  );
};

export default Button;