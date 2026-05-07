import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Split, Layout, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getLineDiff } from '../../lib/diffUtils';
import GlassPanel from '../../components/ui/GlassPanel';
import { Textarea } from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select';
import Badge from '../../components/ui/Badge';

const CodeDiff = () => {
  const navigate = useNavigate();
  const [original, setOriginal] = useState('');
  const [modified, setModified] = useState('');
  const [viewMode, setViewMode] = useState('side-by-side');
  const [diffResult, setDiffResult] = useState(null);
  const [stats, setStats] = useState({ added: 0, removed: 0 });

  const handleCompare = () => {
    if (!original && !modified) return;
    const diffs = getLineDiff(original, modified);
    setDiffResult(diffs);
    
    let added = 0;
    let removed = 0;
    diffs.forEach(d => {
      if (d[0] === 1) added += d[1].split('\n').length - 1 || 1;
      if (d[0] === -1) removed += d[1].split('\n').length - 1 || 1;
    });
    setStats({ added, removed });
  };

  const clear = () => {
    setOriginal('');
    setModified('');
    setDiffResult(null);
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-text-secondary hover:text-white mb-8 group transition-all"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to DEV-DECK
      </button>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4">
            Code <span className="text-purple-bright">Diff.</span>
          </h1>
          <p className="text-text-secondary">Compare two pieces of code and highlight the differences.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary" onClick={clear}>
            <Trash2 size={18} /> Clear
          </Button>
          <Button onClick={handleCompare}>
            Compare Now <ArrowRight size={18} />
          </Button>
        </div>
      </div>

      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setViewMode('side-by-side')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              viewMode === 'side-by-side' ? 'bg-purple-bright text-white shadow-lg shadow-purple-bright/20' : 'bg-white/5 text-text-secondary hover:text-white'
            }`}
          >
            <Split size={16} /> Side by Side
          </button>
          <button 
            onClick={() => setViewMode('unified')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              viewMode === 'unified' ? 'bg-purple-bright text-white shadow-lg shadow-purple-bright/20' : 'bg-white/5 text-text-secondary hover:text-white'
            }`}
          >
            <Layout size={16} /> Unified
          </button>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-green-500/30 border border-green-500" />
            <span className="text-xs text-text-secondary font-bold uppercase tracking-widest">{stats.added} Added</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-red-500/30 border border-red-500" />
            <span className="text-xs text-text-secondary font-bold uppercase tracking-widest">{stats.removed} Removed</span>
          </div>
        </div>
      </div>

      {!diffResult ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-widest text-text-muted ml-1">Original Code</label>
            <Textarea 
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              placeholder="Paste original code here..."
              className="h-[500px] font-mono text-xs leading-relaxed"
            />
          </div>
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-widest text-text-muted ml-1">Modified Code</label>
            <Textarea 
              value={modified}
              onChange={(e) => setModified(e.target.value)}
              placeholder="Paste modified code here..."
              className="h-[500px] font-mono text-xs leading-relaxed"
            />
          </div>
        </div>
      ) : (
        <GlassPanel className="p-0 overflow-hidden border-white/10">
          <div className="bg-white/5 border-b border-white/5 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Badge variant="purple">Diff Result</Badge>
              <span className="text-xs text-text-muted font-mono">Comparing {original.length} vs {modified.length} chars</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setDiffResult(null)}>
              Edit Input
            </Button>
          </div>
          
          <div className="p-6 font-mono text-sm overflow-x-auto custom-scrollbar min-h-[500px]">
            {viewMode === 'unified' ? (
              <div className="space-y-0.5">
                {diffResult.map((d, i) => {
                  const type = d[0];
                  const content = d[1];
                  const lines = content.split('\n');
                  
                  return lines.map((line, li) => {
                    if (li === lines.length - 1 && line === '') return null;
                    return (
                      <div 
                        key={`${i}-${li}`} 
                        className={`flex gap-4 px-2 py-0.5 rounded ${
                          type === 1 ? 'bg-green-500/10 text-green-400 border-l-2 border-green-500' :
                          type === -1 ? 'bg-red-500/10 text-red-400 border-l-2 border-red-500' :
                          'text-text-secondary'
                        }`}
                      >
                        <span className="w-4 shrink-0 opacity-50">{type === 1 ? '+' : type === -1 ? '-' : ' '}</span>
                        <pre className="whitespace-pre-wrap">{line || ' '}</pre>
                      </div>
                    );
                  });
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-8 divide-x divide-white/5">
                <div className="space-y-0.5 pr-4">
                  {diffResult.map((d, i) => {
                    const type = d[0];
                    if (type === 1) return null; // Added in modified, not here
                    const content = d[1];
                    const lines = content.split('\n');
                    
                    return lines.map((line, li) => {
                      if (li === lines.length - 1 && line === '') return null;
                      return (
                        <div 
                          key={`${i}-${li}`} 
                          className={`flex gap-4 px-2 py-0.5 rounded ${
                            type === -1 ? 'bg-red-500/10 text-red-400 border-l-2 border-red-500' : 'text-text-secondary'
                          }`}
                        >
                          <pre className="whitespace-pre-wrap">{line || ' '}</pre>
                        </div>
                      );
                    });
                  })}
                </div>
                <div className="space-y-0.5 pl-8">
                  {diffResult.map((d, i) => {
                    const type = d[0];
                    if (type === -1) return null; // Removed from original, not here
                    const content = d[1];
                    const lines = content.split('\n');
                    
                    return lines.map((line, li) => {
                      if (li === lines.length - 1 && line === '') return null;
                      return (
                        <div 
                          key={`${i}-${li}`} 
                          className={`flex gap-4 px-2 py-0.5 rounded ${
                            type === 1 ? 'bg-green-500/10 text-green-400 border-l-2 border-green-500' : 'text-text-secondary'
                          }`}
                        >
                          <pre className="whitespace-pre-wrap">{line || ' '}</pre>
                        </div>
                      );
                    });
                  })}
                </div>
              </div>
            )}
          </div>
        </GlassPanel>
      )}
    </div>
  );
};

export default CodeDiff;
