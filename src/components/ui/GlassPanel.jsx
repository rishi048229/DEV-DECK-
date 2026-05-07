import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const GlassPanel = ({ children, className, ...props }) => {
  return (
    <div 
      className={cn(
        "glass rounded-2xl p-6 transition-all duration-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassPanel;
