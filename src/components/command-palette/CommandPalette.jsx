import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Command, ArrowRight } from 'lucide-react';
import { TOOLS } from '../../constants/tools';
import { useAppStore } from '../../store/useAppStore';
import { useNavigate } from 'react-router-dom';
import Badge from '../ui/Badge';

const CommandPalette = () => {
  const { isCommandPaletteOpen, setCommandPaletteOpen } = useAppStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const filteredTools = TOOLS.filter(tool => 
    tool.name.toLowerCase().includes(query.toLowerCase()) ||
    tool.category.toLowerCase().includes(query.toLowerCase()) ||
    tool.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setCommandPaletteOpen]);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isCommandPaletteOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredTools.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredTools.length) % filteredTools.length);
    } else if (e.key === 'Enter' && filteredTools.length > 0) {
      navigate(filteredTools[selectedIndex].route);
      setCommandPaletteOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandPaletteOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-xl bg-bg-card border border-white/10 rounded-2xl shadow-2xl overflow-hidden shadow-purple-bright/10"
          >
            <div className="flex items-center px-4 py-4 border-b border-white/5">
              <Search className="text-text-muted mr-3" size={20} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search tools, categories, tags..."
                className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-text-muted text-lg"
              />
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-bold text-text-muted uppercase">
                <span>ESC</span>
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto p-2 custom-scrollbar">
              {filteredTools.length > 0 ? (
                <div className="space-y-1">
                  {filteredTools.map((tool, index) => (
                    <button
                      key={tool.id}
                      onClick={() => {
                        navigate(tool.route);
                        setCommandPaletteOpen(false);
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                        index === selectedIndex ? 'bg-purple-bright text-white' : 'hover:bg-white/5 text-text-secondary'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{tool.emoji}</span>
                        <div className="text-left">
                          <p className={`font-bold ${index === selectedIndex ? 'text-white' : 'text-white'}`}>
                            {tool.name}
                          </p>
                          <p className={`text-xs ${index === selectedIndex ? 'text-white/80' : 'text-text-muted'}`}>
                            {tool.category}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {index === selectedIndex && (
                          <motion.div layoutId="arrow">
                            <ArrowRight size={16} />
                          </motion.div>
                        )}
                        <Badge variant={index === selectedIndex ? 'gray' : 'purple'}>
                          {tool.category}
                        </Badge>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-text-muted">
                  <p>No tools found for "{query}"</p>
                </div>
              )}
            </div>

            <div className="px-4 py-3 bg-white/5 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-white/10">↑↓</span>
                  <span>Navigate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-white/10">Enter</span>
                  <span>Select</span>
                </div>
              </div>
              <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest flex items-center gap-1">
                <Command size={10} /> <span>DEV-DECK v0.1</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
