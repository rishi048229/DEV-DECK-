import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Download, Copy, Trash2 } from 'lucide-react';
import { generatePalette } from '../../lib/paletteGenerator';
import GlassPanel from '../../components/ui/GlassPanel';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Slider from '../../components/ui/Slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select';
import CopyButton from '../../components/ui/CopyButton';
import html2canvas from 'html2canvas';

const ColorPaletteGenerator = () => {
  const navigate = useNavigate();
  const [baseColor, setBaseColor] = useState('#6c2bd9');
  const [type, setType] = useState('analogous');
  const [count, setCount] = useState(5);
  const [palette, setPalette] = useState([]);

  useEffect(() => {
    handleGenerate();
  }, [baseColor, type, count]);

  const handleGenerate = () => {
    const newPalette = generatePalette(baseColor, type, count);
    setPalette(newPalette);
  };

  const handleRandom = () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setBaseColor(randomColor);
  };

  const exportAsPNG = async () => {
    const element = document.getElementById('palette-export');
    const canvas = await html2canvas(element);
    const image = canvas.toDataURL("image/png");
    const link = document.createElement('a');
    link.href = image;
    link.download = `palette-${baseColor}.png`;
    link.click();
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
            Color <span className="text-purple-bright">Palette.</span>
          </h1>
          <p className="text-text-secondary">Generate stunning color schemes for your next project.</p>
        </div>
        <div className="flex gap-4">
          <Button onClick={handleRandom} variant="secondary">
            <RefreshCw size={18} /> Random
          </Button>
          <Button onClick={exportAsPNG}>
            <Download size={18} /> Export PNG
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6">
          <GlassPanel className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Base Color</label>
              <div className="flex gap-3">
                <div 
                  className="w-12 h-12 rounded-xl border border-white/10 shrink-0" 
                  style={{ backgroundColor: baseColor }}
                />
                <Input 
                  value={baseColor} 
                  onChange={(e) => setBaseColor(e.target.value)}
                  placeholder="#000000"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Palette Type</label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="analogous">Analogous</SelectItem>
                  <SelectItem value="complementary">Complementary</SelectItem>
                  <SelectItem value="triadic">Triadic</SelectItem>
                  <SelectItem value="split-complementary">Split Complementary</SelectItem>
                  <SelectItem value="monochromatic">Monochromatic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Colors Count</label>
                <span className="text-xs font-bold text-purple-bright">{count}</span>
              </div>
              <Slider 
                value={[count]} 
                min={3} 
                max={10} 
                step={1} 
                onValueChange={(val) => setCount(val[0])} 
              />
            </div>
          </GlassPanel>
        </div>

        {/* Preview */}
        <div className="lg:col-span-3">
          <div id="palette-export" className="grid grid-cols-1 md:grid-cols-5 gap-4 h-[400px]">
            {palette.map((color, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="relative group rounded-2xl overflow-hidden flex flex-col justify-end p-6 border border-white/5"
                style={{ backgroundColor: color.hex }}
              >
                <div className={color.brightness > 128 ? "text-black" : "text-white"}>
                  <p className="text-xs font-bold opacity-60 uppercase mb-1">Color {i + 1}</p>
                  <p className="text-xl font-black font-display uppercase tracking-tight">{color.hex}</p>
                </div>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all bg-black/20 backdrop-blur-sm">
                  <CopyButton text={color.hex} className="bg-white/20 border-white/20 text-white" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">Copy Hex</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <GlassPanel className="p-4 flex items-center justify-between">
              <div className="text-xs font-bold text-text-muted uppercase tracking-widest">CSS Format</div>
              <code className="text-xs text-purple-bright">--color: {baseColor};</code>
              <CopyButton text={`--color: ${baseColor};`} />
            </GlassPanel>
            <GlassPanel className="p-4 flex items-center justify-between">
              <div className="text-xs font-bold text-text-muted uppercase tracking-widest">RGB Format</div>
              <code className="text-xs text-purple-bright">{palette[0]?.rgb}</code>
              <CopyButton text={palette[0]?.rgb || ''} />
            </GlassPanel>
            <GlassPanel className="p-4 flex items-center justify-between">
              <div className="text-xs font-bold text-text-muted uppercase tracking-widest">HSL Format</div>
              <code className="text-xs text-purple-bright">{palette[0]?.hsl}</code>
              <CopyButton text={palette[0]?.hsl || ''} />
            </GlassPanel>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPaletteGenerator;
