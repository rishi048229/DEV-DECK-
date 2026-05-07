import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Copy, Download, Type, AlignLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateLorem } from '../../lib/loremGenerator';
import GlassPanel from '../../components/ui/GlassPanel';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select';
import CopyButton from '../../components/ui/CopyButton';
import Toggle from '../../components/ui/Toggle';
import toast from 'react-hot-toast';

const LoremIpsum = () => {
  const navigate = useNavigate();
  const [type, setType] = useState('paragraphs');
  const [count, setCount] = useState(3);
  const [variant, setVariant] = useState('classic');
  const [generatedText, setGeneratedText] = useState('');
  const [includeHtml, setIncludeHtml] = useState(false);

  useEffect(() => {
    handleGenerate();
  }, []);

  const handleGenerate = () => {
    const rawText = generateLorem(type, count, variant);
    
    if (includeHtml && type === 'paragraphs') {
      const htmlText = rawText.split('\n\n').map(p => `<p>${p}</p>`).join('\n\n');
      setGeneratedText(htmlText);
    } else {
      setGeneratedText(rawText);
    }
  };

  const downloadTxt = () => {
    const element = document.createElement("a");
    const file = new Blob([generatedText], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "lorem-ipsum.txt";
    document.body.appendChild(element);
    element.click();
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
            Lorem <span className="text-purple-bright">Ipsum.</span>
          </h1>
          <p className="text-text-secondary">Generate high-quality placeholder text in various styles and formats.</p>
        </div>
        <div className="flex gap-4">
          <Button onClick={handleGenerate}>
            <RefreshCw size={18} /> Regenerate
          </Button>
          <Button variant="secondary" onClick={downloadTxt}>
            <Download size={18} /> Download .txt
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6">
          <GlassPanel className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Type</label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paragraphs">Paragraphs</SelectItem>
                  <SelectItem value="sentences">Sentences</SelectItem>
                  <SelectItem value="words">Words</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Count</label>
              <Input 
                type="number" 
                value={count} 
                onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
                min={1}
                max={50}
              />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Style Variant</label>
              <Select value={variant} onValueChange={setVariant}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="classic">Classic Lorem</SelectItem>
                  <SelectItem value="hacker">Hacker Style</SelectItem>
                  <SelectItem value="hipster">Hipster (Classic+)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-bold text-white">HTML Tags</p>
                <p className="text-[10px] text-text-muted uppercase">Wrap in &lt;p&gt;</p>
              </div>
              <Toggle checked={includeHtml} onCheckedChange={setIncludeHtml} />
            </div>
          </GlassPanel>
        </div>

        {/* Output */}
        <div className="lg:col-span-3 space-y-6">
          <GlassPanel className="relative min-h-[500px]">
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <CopyButton text={generatedText} />
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={generatedText}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-invert max-w-none"
              >
                <div className="text-text-secondary leading-relaxed whitespace-pre-wrap font-body text-lg">
                  {generatedText}
                </div>
              </motion.div>
            </AnimatePresence>

            {generatedText.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-text-muted">
                Click generate to see text here
              </div>
            )}
          </GlassPanel>

          <div className="flex items-center gap-6 text-xs font-bold text-text-muted uppercase tracking-widest ml-2">
            <div className="flex items-center gap-2"><Type size={14} /> {generatedText.length} Characters</div>
            <div className="flex items-center gap-2"><AlignLeft size={14} /> {generatedText.split(/\s+/).length} Words</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoremIpsum;
