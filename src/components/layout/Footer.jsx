import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative z-10 pt-20 pb-10 border-t border-white/5 bg-bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-1 mb-6">
              <span className="text-2xl font-bold font-display tracking-tight text-white">DEV</span>
              <span className="text-2xl font-bold font-display tracking-tight text-purple-bright">DECK</span>
            </Link>
            <p className="text-text-secondary max-w-sm mb-8">
              A premium, comprehensive hub for developer tools. 100% client-side, private, and always free.
            </p>
            <div className="flex items-center gap-4">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-lg bg-white/5 text-text-secondary hover:text-white hover:bg-white/10 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Tools</h4>
            <ul className="space-y-4">
              <li><Link to="/tools/color-palette" className="text-text-secondary hover:text-purple-bright transition-colors">Color Palette</Link></li>
              <li><Link to="/tools/jwt-decoder" className="text-text-secondary hover:text-purple-bright transition-colors">JWT Decoder</Link></li>
              <li><Link to="/tools/code-diff" className="text-text-secondary hover:text-purple-bright transition-colors">Code Diff</Link></li>
              <li><Link to="/tools/markdown-pdf" className="text-text-secondary hover:text-purple-bright transition-colors">Markdown to PDF</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-text-secondary hover:text-purple-bright transition-colors">Documentation</a></li>
              <li><a href="#" className="text-text-secondary hover:text-purple-bright transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-text-secondary hover:text-purple-bright transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-text-secondary hover:text-purple-bright transition-colors">GitHub Repo</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-text-muted text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> for the dev community
          </p>
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} DEV-DECK. All rights reserved.
          </p>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-glow blur-[120px] rounded-full pointer-events-none opacity-50" />
    </footer>
  );
};

export default Footer;
