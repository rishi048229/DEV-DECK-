import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, Wand2, Download, Copy, FileCode, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { traceImage } from '../../lib/svgTrace';
import GlassPanel from '../../components/ui/GlassPanel';
import DropZone from '../../components/ui/DropZone';
import Button from '../../components/ui/Button';
import Slider from '../../components/ui/Slider';
import CodeBlock from '../../components/ui/CodeBlock';
import toast from 'react-hot-toast';

const ImageToSVG = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [svg, setSvg] = useState('');
  const [threshold, setThreshold] = useState(128);
  const [loading, setLoading] = useState(false);

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) {
      setFile(null);
      setPreview(null);
      setSvg('');
      return;
    }
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(selectedFile);
  };

  const handleTrace = async () => {
    if (!preview) return;
    setLoading(true);
    try {
      const generatedSvg = await traceImage(preview, threshold);
      setSvg(generatedSvg);
      toast.success('Image traced successfully');
    } catch (err) {
      toast.error('Tracing failed');
    }
    setLoading(false);
  };

  const downloadSvg = () => {
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'traced-image.svg';
    link.click();
    URL.revokeObjectURL(url);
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
            Image to <span className="text-purple-bright">SVG.</span>
          </h1>
          <p className="text-text-secondary">Convert raster images into scalable vector graphics using edge detection.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload & Controls */}
        <div className="space-y-6">
          <GlassPanel className="space-y-6">
            <DropZone onFileSelect={handleFileSelect} />
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Trace Threshold</label>
                <span className="text-xs font-bold text-purple-bright">{threshold}</span>
              </div>
              <Slider 
                value={[threshold]} 
                min={0} 
                max={255} 
                step={1} 
                onValueChange={(val) => setThreshold(val[0])}
              />
              <p className="text-[10px] text-text-muted italic">Lower value = less detail, Higher value = more detail</p>
            </div>

            <Button 
              className="w-full h-14" 
              onClick={handleTrace} 
              disabled={!preview || loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Tracing Image...
                </div>
              ) : (
                <><Wand2 size={20} /> Trace to SVG</>
              )}
            </Button>
          </GlassPanel>

          {preview && (
            <GlassPanel className="p-4 flex flex-col items-center">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted self-start mb-4">Original Preview</label>
              <img src={preview} alt="Original" className="max-h-[200px] rounded-lg shadow-xl" />
            </GlassPanel>
          )}
        </div>

        {/* Result */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {svg ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <GlassPanel className="aspect-square flex items-center justify-center bg-white/[0.02] overflow-hidden relative">
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button variant="secondary" size="sm" onClick={downloadSvg}><Download size={14} /></Button>
                  </div>
                  <div 
                    className="w-full h-full p-12 text-purple-bright"
                    dangerouslySetInnerHTML={{ __html: svg }} 
                  />
                </GlassPanel>

                <GlassPanel className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
                      <FileCode size={14} /> SVG Code
                    </h3>
                  </div>
                  <div className="max-h-[300px] overflow-hidden">
                    <CodeBlock code={svg} language="xml" className="max-h-[300px]" />
                  </div>
                </GlassPanel>
              </motion.div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-white/5 rounded-3xl">
                <ImageIcon size={48} className="text-text-muted mb-6" />
                <h3 className="text-xl font-bold text-white mb-2">Traced Result</h3>
                <p className="text-text-secondary max-w-xs">
                  Upload an image and click "Trace to SVG" to see the vector conversion here.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ImageToSVG;
