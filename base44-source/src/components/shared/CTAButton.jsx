import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CTAButton({ to, children, variant = 'primary', size = 'default', className = '', icon = true }) {
  const variants = {
    primary: 'bg-pulse-orange hover:bg-pulse-orange/90 text-white shadow-lg shadow-pulse-orange/20 hover:shadow-xl hover:shadow-pulse-orange/30',
    secondary: 'bg-deep-purple hover:bg-deep-purple/90 text-white shadow-lg shadow-deep-purple/20',
    outline: 'border-2 border-pulse-orange text-pulse-orange hover:bg-pulse-orange hover:text-white bg-transparent',
    ghost: 'text-pulse-orange hover:bg-light-orange bg-transparent',
  };

  const sizes = {
    default: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
    sm: 'px-4 py-2 text-sm',
  };

  const btnClass = `inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={btnClass}>
        {children}
        {icon && <ArrowRight className="w-4 h-4" />}
      </Link>
    );
  }

  return (
    <button className={btnClass}>
      {children}
      {icon && <ArrowRight className="w-4 h-4" />}
    </button>
  );
}