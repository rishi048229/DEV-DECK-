import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAppStore } from '../../store/useAppStore';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Card = ({ children, className, onClick, ...props }) => {
  const setCursorState = useAppStore((state) => state.setCursorState);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      onMouseEnter={() => setCursorState('hover')}
      onMouseLeave={() => setCursorState('default')}
      onClick={onClick}
      className={cn(
        "card-wrapper relative group bg-bg-card rounded-2xl p-1 overflow-hidden transition-all duration-500",
        onClick && "cursor-pointer",
        className
      )}
      {...props}
    >
      {/* Running border - handled by CSS in animations.css */}
      <div className="card-running-border" />
      
      <div className="relative z-10 w-full h-full bg-bg-card rounded-[14px] p-6 border border-white/5 transition-colors group-hover:border-purple-bright/20">
        {children}
      </div>
    </motion.div>
  );
};

export default Card;
