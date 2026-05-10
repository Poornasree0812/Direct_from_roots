import React from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Common Button component designed for accessibility and farmer-friendliness.
 * variant: 'primary' (Green for success/buy), 'secondary' (Blue for neutral/info)
 * size: 'xl' is default for farmer actions to ensure easy tapping on mobile.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800',
      secondary: 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800',
      outline: 'border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50',
      danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg font-semibold',
      xl: 'px-8 py-4 text-xl font-bold shadow-lg', // Ultra-large for farmers
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
