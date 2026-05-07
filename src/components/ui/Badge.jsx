import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Badge = ({ children, className, variant = 'purple' }) => {
  const variants = {
    purple: "bg-purple-bright/10 text-purple-bright border-purple-bright/20",
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    green: "bg-green-500/10 text-green-400 border-green-500/20",
    red: "bg-red-500/10 text-red-400 border-red-500/20",
    gray: "bg-white/5 text-text-secondary border-white/10",
  };

  return (
    <span className={cn(
      "px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded-full border",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

export default Badge;
