import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Input = React.forwardRef(({ className, type, label, error, ...props }, ref) => {
  return (
    <div className="w-full space-y-2">
      {label && <label className="text-xs font-bold uppercase tracking-wider text-text-secondary ml-1">{label}</label>}
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white ring-offset-bg-primary file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-bright/50 focus-visible:border-purple-bright transition-all disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-red-500 focus-visible:ring-red-500/50",
          className
        )}
        ref={ref}
        {...props}
      />
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
});

Input.displayName = "Input";

export const Textarea = React.forwardRef(({ className, label, error, ...props }, ref) => {
  return (
    <div className="w-full space-y-2">
      {label && <label className="text-xs font-bold uppercase tracking-wider text-text-secondary ml-1">{label}</label>}
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white ring-offset-bg-primary placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-bright/50 focus-visible:border-purple-bright transition-all disabled:cursor-not-allowed disabled:opacity-50 resize-y",
          error && "border-red-500 focus-visible:ring-red-500/50",
          className
        )}
        ref={ref}
        {...props}
      />
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
});

Textarea.displayName = "Textarea";

export default Input;
