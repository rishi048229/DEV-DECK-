import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Github, Menu, X, Rocket } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const setCommandPaletteOpen = useAppStore((state) => state.setCommandPaletteOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/#tools' },
    { name: 'Categories', path: '/#categories' },
    { name: 'About', path: '/#about' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full h-16 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-[#080808]/80 backdrop-blur-xl border-white/10" 
          : "bg-transparent border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 group">
          <span className="text-2xl font-bold font-display tracking-tight text-white">DEV</span>
          <span className="text-2xl font-bold font-display tracking-tight text-purple-bright">DECK</span>
          <span className="logo-cursor" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={cn(
                "relative text-sm font-medium transition-colors hover:text-purple-bright",
                location.pathname === link.path ? "text-purple-bright" : "text-text-secondary"
              )}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-purple-bright"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCommandPaletteOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
          >
            <Search size={16} className="text-text-secondary group-hover:text-white" />
            <span className="text-xs text-text-muted hidden sm:block">⌘K</span>
          </button>

          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 text-text-secondary hover:text-white transition-colors hidden sm:block"
          >
            <Github size={20} />
          </a>

          <button className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-purple-mid to-purple-bright text-white font-semibold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-purple-bright/20">
            Get Started
          </button>

          {/* Mobile Menu Trigger */}
          <button 
            className="md:hidden p-2 text-text-secondary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 w-full bg-[#0f0f0f] border-b border-white/10 p-6 flex flex-col gap-6 md:hidden z-40"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl font-medium text-text-secondary hover:text-purple-bright"
              >
                {link.name}
              </Link>
            ))}
            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-mid to-purple-bright text-white font-bold text-lg">
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
