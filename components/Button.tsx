import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  onClick?: () => void;
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  target?: string;
  rel?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  href,
  type,
  disabled,
  target,
  rel
}) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/50 border border-transparent",
    secondary: "bg-white text-vertexx-dark hover:bg-gray-100 shadow-lg border border-transparent",
    outline: "bg-transparent border border-blue-500/50 text-blue-400 hover:border-blue-400 hover:bg-blue-950/30"
  };

  const disabledStyles = disabled ? "opacity-70 cursor-not-allowed pointer-events-none" : "";

  const Component = href ? motion.a : motion.button;
  const props = href ? { href, onClick, target, rel } : { onClick, type, disabled };

  return (
    // @ts-ignore - framer motion types for polymorphic components can be tricky
    <Component
      {...props}
      className={`${baseStyles} ${variants[variant]} ${disabledStyles} ${className}`}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
    >
      {children}
    </Component>
  );
};

export default Button;