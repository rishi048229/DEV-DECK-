import React from 'react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../../constants/categories';
import { useAppStore } from '../../store/useAppStore';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const CategoryFilter = () => {
  const { activeCategory, setActiveCategory, setCursorState } = useAppStore();

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          onClick={() => setActiveCategory(category.id)}
          onMouseEnter={() => setCursorState('hover')}
          onMouseLeave={() => setCursorState('default')}
          className={cn(
            "relative px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border",
            activeCategory === category.id 
              ? "text-white border-transparent" 
              : "text-text-secondary border-white/10 bg-white/5 hover:border-white/20 hover:text-white"
          )}
        >
          {activeCategory === category.id && (
            <motion.div
              layoutId="activeCategory"
              className="absolute inset-0 bg-gradient-to-r from-purple-mid to-purple-bright rounded-full shadow-lg shadow-purple-bright/20"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            {category.emoji} {category.name}
          </span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
