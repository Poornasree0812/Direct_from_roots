import React from 'react';
import { cn } from '../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

/**
 * Standard Input component with large touch targets and clear labeling.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="block text-lg font-medium text-gray-700 px-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'flex h-14 w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-2 text-lg ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus:outline-none focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors',
            error && 'border-red-500 focus:border-red-500',
            className
          )}
          {...props}
        />
        {error && <p className="text-sm font-medium text-red-500 px-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
