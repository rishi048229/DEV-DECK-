import React, { useState, useCallback } from 'react';
import { Upload, File, X, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const DropZone = ({ onFileSelect, accept = "image/*", maxSize = 5242880 }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const setCursorState = useAppStore((state) => state.setCursorState);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      processFile(droppedFile);
    }
  }, []);

  const handleFileInput = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  };

  const processFile = (file) => {
    if (file.size > maxSize) {
      alert("File is too large! Max size is 5MB.");
      return;
    }
    setFile(file);
    onFileSelect?.(file);
  };

  const clearFile = (e) => {
    e.stopPropagation();
    setFile(null);
    onFileSelect?.(null);
  };

  return (
    <div 
      className={cn(
        "relative w-full min-h-[200px] rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-8 cursor-pointer",
        isDragActive 
          ? "border-purple-bright bg-purple-bright/5 scale-[1.01]" 
          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]",
        file && "border-green-500/50 bg-green-500/5"
      )}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onMouseEnter={() => setCursorState('hover')}
      onMouseLeave={() => setCursorState('default')}
      onClick={() => document.getElementById('file-input').click()}
    >
      <input 
        id="file-input" 
        type="file" 
        className="hidden" 
        accept={accept} 
        onChange={handleFileInput}
      />

      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div 
            key="empty"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <div className="p-4 rounded-full bg-purple-bright/10 text-purple-bright">
              <Upload size={32} />
            </div>
            <div>
              <p className="text-white font-bold">Click or drag file to upload</p>
              <p className="text-text-muted text-sm mt-1">Supports PNG, JPG, WebP (Max 5MB)</p>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="file"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <div className="p-4 rounded-full bg-green-500/10 text-green-500">
              <CheckCircle size={32} />
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
              <File size={16} className="text-text-secondary" />
              <span className="text-white text-sm font-medium">{file.name}</span>
              <button 
                onClick={clearFile}
                className="p-1 hover:bg-white/10 rounded-full text-text-muted hover:text-red-400 transition-all"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DropZone;
