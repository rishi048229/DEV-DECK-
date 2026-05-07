import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TOOLS } from '../../constants/tools';
import ToolCard from './ToolCard';
import CategoryFilter from './CategoryFilter';
import { useAppStore } from '../../store/useAppStore';

const ToolsGrid = () => {
  const { activeCategory, searchQuery } = useAppStore();

  const filteredTools = TOOLS.filter((tool) => {
    const matchesCategory = activeCategory === 'all' || tool.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="tools" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black font-display text-white mb-4">
              Powerful <span className="text-purple-bright">Tools.</span>
            </h2>
            <p className="text-text-secondary max-w-xl">
              Select a category or search for a specific tool. All tools run entirely in your browser.
            </p>
          </div>
          <CategoryFilter />
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool) => (
              <motion.div
                key={tool.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ToolCard tool={tool} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredTools.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-text-secondary text-xl font-medium">No tools found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ToolsGrid;
