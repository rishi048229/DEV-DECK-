import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import { ArrowRight } from 'lucide-react';
const ToolCard = ({ tool }) => {

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="card-wrapper relative h-full bg-bg-card rounded-2xl p-1 overflow-hidden transition-all duration-500"
    >
      {/* Running border - CSS property animation */}
      <div className="card-running-border" />
      
      <div className="relative z-10 h-full w-full bg-bg-card rounded-[14px] p-6 flex flex-col border border-white/5 group transition-colors hover:border-purple-bright/20">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl">
            {tool.emoji}
          </div>
          <Badge>{tool.category}</Badge>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-bright transition-colors">
          {tool.name}
        </h3>
        
        <p className="text-text-secondary text-sm leading-relaxed mb-8 flex-grow">
          {tool.description}
        </p>
        
        <Link 
          to={tool.route}
          className="flex items-center gap-2 text-sm font-bold text-purple-bright group-hover:gap-3 transition-all"
        >
          Open Tool <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
};

export default ToolCard;
