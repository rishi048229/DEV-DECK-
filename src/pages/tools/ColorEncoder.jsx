import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Copy, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { hexToRgb, rgbToHex, rgbToHsl, hslToRgb, rgbToCmyk, getBrightness } from '../../lib/colorUtils';
import GlassPanel from '../../components/ui/GlassPanel';
import Input from '../../components/ui/Input';
import CopyButton from '../../components/ui/CopyButton';
import Badge from '../../components/ui/Badge';

const ColorEncoder = () => {
  const navigate = useNavigate();
  const [hex, setHex] = useState('#6c2bd9');
  const [rgb, setRgb] = useState({ r: 108, g: 43, b: 217 });
  const [hsl, setHsl] = useState({ h: 262, s: 67, l: 51 });
  const [cmyk, setCmyk] = useState({ c: 50, m: 80, y: 0, k: 15 });
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('color-history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const updateAllFromHex = (newHex) => {
    if (!/^#([A-Fa-f0-9]{3}){1,2}$/.test(newHex)) {
      setHex(newHex);
      return;
    }
    setHex(newHex);
    const newRgb = hexToRgb(newHex);
    if (newRgb) {
      setRgb(newRgb);
      const newHsl = rgbToHsl(newRgb.r, newRgb.g, newRgb.b);
      setHsl(newHsl);
      setCmyk(rgbToCmyk(newRgb.r, newRgb.g, newRgb.b));
      addToHistory(newHex);
    }
  };

  const updateAllFromRgb = (r, g, b) => {
    const newRgb = { 
      r: Math.max(0, Math.min(255, parseInt(r) || 0)), 
      g: Math.max(0, Math.min(255, parseInt(g) || 0)), 
      b: Math.max(0, Math.min(255, parseInt(b) || 0)) 
    };
    setRgb(newRgb);
    const newHex = rgbToHex(newRgb.r, newRgb.g, newRgb.b);
    setHex(newHex);
    setHsl(rgbToHsl(newRgb.r, newRgb.g, newRgb.b));
    setCmyk(rgbToCmyk(newRgb.r, newRgb.g, newRgb.b));
    addToHistory(newHex);
  };

  const addToHistory = (color) => {
    setHistory(prev => {
      const filtered = prev.filter(c => c !== color);
      const updated = [color, ...filtered].slice(0, 10);
      localStorage.setItem('color-history', JSON.stringify(updated));
      return updated;
    });
  };

  const brightness = getBrightness(rgb.r, rgb.g, rgb.b);
  const isDark = brightness < 128;

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-text-secondary hover:text-white mb-8 group transition-all"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to DEV-DECK
      </button>

      <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4">
        Color <span className="text-purple-bright">Encoder.</span>
      </h1>
      <p className="text-text-secondary mb-12">Convert colors between all major web formats with live preview.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Panel */}
        <div className="space-y-6">
          <GlassPanel className="space-y-8">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">HEX Format</label>
              <div className="relative">
                <Input 
                  value={hex} 
                  onChange={(e) => updateAllFromHex(e.target.value)}
                  className="text-2xl font-black font-display tracking-tight pr-14"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <CopyButton text={hex} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">RGB Format</label>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Input 
                    type="number" 
                    value={rgb.r} 
                    onChange={(e) => updateAllFromRgb(e.target.value, rgb.g, rgb.b)}
                    label="Red"
                  />
                </div>
                <div className="space-y-2">
                  <Input 
                    type="number" 
                    value={rgb.g} 
                    onChange={(e) => updateAllFromRgb(rgb.r, e.target.value, rgb.b)}
                    label="Green"
                  />
                </div>
                <div className="space-y-2">
                  <Input 
                    type="number" 
                    value={rgb.b} 
                    onChange={(e) => updateAllFromRgb(rgb.r, rgb.g, e.target.value)}
                    label="Blue"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-text-muted uppercase">HSL</span>
                  <span className="text-xs text-text-secondary">{hsl.h}°, {hsl.s}%, {hsl.l}%</span>
                </div>
                <CopyButton text={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} className="w-full justify-between px-4">
                  <span className="text-xs">Copy HSL</span>
                </CopyButton>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-text-muted uppercase">CMYK</span>
                  <span className="text-xs text-text-secondary">{cmyk.c}%, {cmyk.m}%, {cmyk.y}%, {cmyk.k}%</span>
                </div>
                <CopyButton text={`cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`} className="w-full justify-between px-4">
                  <span className="text-xs">Copy CMYK</span>
                </CopyButton>
              </div>
            </div>
          </GlassPanel>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-text-muted uppercase tracking-widest">
              <Clock size={14} /> Recent Colors
            </div>
            <div className="flex flex-wrap gap-3">
              {history.map((color, i) => (
                <motion.button
                  key={`${color}-${i}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-lg border border-white/10 shadow-lg"
                  style={{ backgroundColor: color }}
                  onClick={() => updateAllFromHex(color)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          <motion.div 
            animate={{ backgroundColor: hex }}
            className="w-full aspect-square md:aspect-auto md:h-[400px] rounded-3xl border border-white/10 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden"
          >
            <div className={isDark ? "text-white" : "text-black"}>
              <h2 className="text-6xl md:text-8xl font-black font-display uppercase tracking-tighter text-center">
                {hex}
              </h2>
            </div>
            
            <div className="absolute bottom-8 left-8 flex gap-3">
              <Badge variant={isDark ? "gray" : "blue"}>{isDark ? "Dark Color" : "Light Color"}</Badge>
              <Badge variant="purple">Contrast: {Math.round(brightness / 2.55)}%</Badge>
            </div>
          </motion.div>

          <GlassPanel className="space-y-6">
            <h3 className="font-bold text-white uppercase text-xs tracking-widest">Code Implementation</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                <span className="text-xs font-mono text-text-secondary">--color: {hex};</span>
                <CopyButton text={`--color: ${hex};`} />
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                <span className="text-xs font-mono text-text-secondary">bg-[{hex}]</span>
                <CopyButton text={`bg-[${hex}]`} />
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                <span className="text-xs font-mono text-text-secondary">UIColor(hex: "{hex}")</span>
                <CopyButton text={`UIColor(hex: "${hex}")`} />
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
};

export default ColorEncoder;
