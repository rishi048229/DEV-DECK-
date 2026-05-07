import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Type, Search, Settings2, Download, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassPanel from '../../components/ui/GlassPanel';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Slider from '../../components/ui/Slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select';
import { Textarea } from '../../components/ui/Input';

const GOOGLE_FONTS = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Poppins', 'Montserrat', 
  'Syne', 'DM Sans', 'JetBrains Mono', 'Fira Code', 'Playfair Display',
  'Outfit', 'Space Grotesk', 'Plus Jakarta Sans', 'Cabinet Grotesque'
];

const FontPreview = () => {
  const navigate = useNavigate();
  const [text, setText] = useState('The quick brown fox jumps over the lazy dog');
  const [fontSize, setFontSize] = useState(48);
  const [fontWeight, setFontWeight] = useState('400');
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1.5);
  const [alignment, setAlignment] = useState('left');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFonts = GOOGLE_FONTS.filter(f => 
    f.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            Font <span className="text-purple-bright">Preview.</span>
          </h1>
          <p className="text-text-secondary">Compare popular Google Fonts and fine-tune your typography settings.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6">
          <GlassPanel className="space-y-6 sticky top-32">
            <h3 className="font-bold text-white uppercase text-xs tracking-widest flex items-center gap-2">
              <Settings2 size={16} /> Typography
            </h3>
            
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Sample Text</label>
              <Textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type something..."
                className="h-24 text-sm"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Size</label>
                <span className="text-xs font-bold text-purple-bright">{fontSize}px</span>
              </div>
              <Slider value={[fontSize]} min={12} max={120} step={1} onValueChange={(val) => setFontSize(val[0])} />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Weight</label>
              <Select value={fontWeight} onValueChange={setFontWeight}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="300">Light (300)</SelectItem>
                  <SelectItem value="400">Regular (400)</SelectItem>
                  <SelectItem value="500">Medium (500)</SelectItem>
                  <SelectItem value="600">Semi-Bold (600)</SelectItem>
                  <SelectItem value="700">Bold (700)</SelectItem>
                  <SelectItem value="800">Extra-Bold (800)</SelectItem>
                  <SelectItem value="900">Black (900)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Letter Spacing</label>
                <span className="text-xs font-bold text-purple-bright">{letterSpacing}px</span>
              </div>
              <Slider value={[letterSpacing]} min={-5} max={20} step={0.5} onValueChange={(val) => setLetterSpacing(val[0])} />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Alignment</label>
              <div className="flex gap-2">
                <button 
                  onClick={() => setAlignment('left')}
                  className={`flex-1 p-2 rounded-lg border transition-all flex justify-center ${alignment === 'left' ? 'bg-purple-bright border-purple-bright text-white' : 'bg-white/5 border-white/10 text-text-muted'}`}
                >
                  <AlignLeft size={18} />
                </button>
                <button 
                  onClick={() => setAlignment('center')}
                  className={`flex-1 p-2 rounded-lg border transition-all flex justify-center ${alignment === 'center' ? 'bg-purple-bright border-purple-bright text-white' : 'bg-white/5 border-white/10 text-text-muted'}`}
                >
                  <AlignCenter size={18} />
                </button>
                <button 
                  onClick={() => setAlignment('right')}
                  className={`flex-1 p-2 rounded-lg border transition-all flex justify-center ${alignment === 'right' ? 'bg-purple-bright border-purple-bright text-white' : 'bg-white/5 border-white/10 text-text-muted'}`}
                >
                  <AlignRight size={18} />
                </button>
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* List */}
        <div className="lg:col-span-3 space-y-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Google Fonts..."
              className="pl-12 h-14"
            />
          </div>

          <div className="space-y-12">
            {filteredFonts.map(font => (
              <motion.div
                key={font}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-text-muted">
                      <Type size={16} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{font}</h3>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Download size={14} /> Import CSS
                  </Button>
                </div>
                
                <div 
                  className="min-h-[100px] text-white overflow-hidden"
                  style={{ 
                    fontFamily: font,
                    fontSize: `${fontSize}px`,
                    fontWeight: fontWeight,
                    letterSpacing: `${letterSpacing}px`,
                    lineHeight: lineHeight,
                    textAlign: alignment
                  }}
                >
                  {text || 'Type something to see preview...'}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Inject Google Fonts */}
      <style dangerouslySetInnerHTML={{ __html: `
        ${GOOGLE_FONTS.map(f => `@import url('https://fonts.googleapis.com/css2?family=${f.replace(/ /g, '+')}:wght@300;400;500;600;700;800;900&display=swap');`).join('\n')}
      `}} />
    </div>
  );
};

export default FontPreview;
