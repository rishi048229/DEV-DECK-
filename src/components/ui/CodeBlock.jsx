import React, { useEffect, useRef } from 'react';
import hljs from 'highlight.js';
import 'highlight.js/styles/atom-one-dark.css';
import CopyButton from './CopyButton';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const CodeBlock = ({ code, language = 'javascript', className, showCopy = true }) => {
  const codeRef = useRef(null);

  useEffect(() => {
    if (codeRef.current) {
      hljs.highlightElement(codeRef.current);
    }
  }, [code, language]);

  return (
    <div className={cn("relative group rounded-xl overflow-hidden bg-[#0a0a0f] border border-white/5", className)}>
      {showCopy && (
        <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <CopyButton text={code} />
        </div>
      )}
      <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
        <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest ml-2">{language}</span>
      </div>
      <pre className="p-4 overflow-x-auto custom-scrollbar">
        <code 
          ref={codeRef} 
          className={cn(`language-${language} text-sm font-mono`)}
          style={{ background: 'transparent' }}
        >
          {code}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;
