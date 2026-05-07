import React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-12 items-center justify-center rounded-xl bg-white/5 p-1 text-text-secondary border border-white/10",
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "relative inline-flex items-center justify-center whitespace-nowrap rounded-lg px-6 py-2 text-sm font-bold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-white z-10",
      className
    )}
    {...props}
  >
    <span className="relative z-10">{props.children}</span>
    {props['data-state'] === 'active' && (
      <motion.div
        layoutId="activeTab"
        className="absolute inset-0 bg-purple-bright rounded-lg shadow-lg shadow-purple-bright/20"
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      />
    )}
    {/* Radix uses data-state=active, so we need to handle the animation differently for the initial render or use a custom component */}
  </TabsPrimitive.Trigger>
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

// Custom TabsTrigger with motion for the background
const CustomTabsTrigger = React.forwardRef(({ className, children, ...props }, ref) => {
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        "group relative inline-flex items-center justify-center whitespace-nowrap rounded-lg px-6 py-2 text-sm font-bold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-white",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <TabsPrimitive.Content value={props.value} className="hidden" /> {/* Dummy to help state */}
    </TabsPrimitive.Trigger>
  );
});

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4 focus-visible:outline-none",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
