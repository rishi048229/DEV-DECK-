import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Download, FileCode, Bold, Italic, Heading1, Heading2, Link as LinkIcon, Code, List, Minus } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import GlassPanel from '../../components/ui/GlassPanel';
import { Textarea } from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const MarkdownToPDF = () => {
  const navigate = useNavigate();
  const [markdown, setMarkdown] = useState('# Hello World\n\nThis is a premium **Markdown to PDF** converter.\n\n### Features\n- Live Preview\n- GFM Support\n- High Quality Export\n\n```javascript\nconsole.log("DEV-DECK");\n```');
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    const element = document.getElementById('markdown-preview');
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#ffffff'
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('document.pdf');
      toast.success('PDF exported successfully');
    } catch (err) {
      toast.error('Failed to export PDF');
    }
    setLoading(false);
  };

  const insertText = (before, after = '') => {
    const textarea = document.getElementById('markdown-editor');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);
    const newText = text.substring(0, start) + before + selectedText + after + text.substring(end);
    setMarkdown(newText);
    textarea.focus();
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
            Markdown <span className="text-purple-bright">PDF.</span>
          </h1>
          <p className="text-text-secondary">Write markdown and export it as a beautifully styled PDF document.</p>
        </div>
        <Button onClick={handleExport} disabled={loading}>
          <Download size={18} /> {loading ? 'Exporting...' : 'Export as PDF'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[700px]">
        {/* Editor */}
        <div className="flex flex-col gap-4 h-full">
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 p-1 rounded-xl">
            <button onClick={() => insertText('**', '**')} className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-white"><Bold size={16} /></button>
            <button onClick={() => insertText('_', '_')} className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-white"><Italic size={16} /></button>
            <button onClick={() => insertText('# ')} className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-white"><Heading1 size={16} /></button>
            <button onClick={() => insertText('## ')} className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-white"><Heading2 size={16} /></button>
            <div className="w-px h-6 bg-white/10 mx-1" />
            <button onClick={() => insertText('[', '](url)')} className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-white"><LinkIcon size={16} /></button>
            <button onClick={() => insertText('`', '`')} className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-white"><Code size={16} /></button>
            <button onClick={() => insertText('- ')} className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-white"><List size={16} /></button>
            <button onClick={() => insertText('---\n')} className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-white"><Minus size={16} /></button>
          </div>
          <Textarea 
            id="markdown-editor"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="flex-1 font-mono text-sm leading-relaxed p-6 h-full"
            placeholder="Write your markdown here..."
          />
        </div>

        {/* Preview */}
        <GlassPanel className="h-full flex flex-col p-0 overflow-hidden bg-white">
          <div className="bg-gray-100 border-b border-gray-200 px-6 py-3 flex items-center justify-between shrink-0">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Document Preview (A4)</span>
          </div>
          <div className="flex-1 overflow-y-auto p-12 bg-white" id="markdown-preview">
            <article className="prose prose-sm md:prose-base max-w-none text-gray-800 markdown-body">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {markdown}
              </ReactMarkdown>
            </article>
          </div>
        </GlassPanel>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .markdown-body h1 { font-size: 2.25em; font-weight: 800; margin-bottom: 0.88em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
        .markdown-body h2 { font-size: 1.5em; font-weight: 700; margin-bottom: 0.88em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; margin-top: 1.5em; }
        .markdown-body h3 { font-size: 1.25em; font-weight: 700; margin-top: 1.5em; margin-bottom: 0.88em; }
        .markdown-body p { margin-bottom: 1em; line-height: 1.6; }
        .markdown-body ul { list-style-type: disc; padding-left: 2em; margin-bottom: 1em; }
        .markdown-body li { margin-bottom: 0.5em; }
        .markdown-body code { background-color: rgba(27,31,35,0.05); padding: 0.2em 0.4em; border-radius: 3px; font-family: monospace; font-size: 85%; }
        .markdown-body pre { background-color: #f6f8fa; padding: 16px; border-radius: 6px; overflow: auto; margin-bottom: 1em; }
        .markdown-body pre code { background-color: transparent; padding: 0; }
        .markdown-body blockquote { border-left: 4px solid #dfe2e5; color: #6a737d; padding-left: 1em; margin-bottom: 1em; }
        .markdown-body table { width: 100%; border-collapse: collapse; margin-bottom: 1em; }
        .markdown-body th, .markdown-body td { border: 1px solid #dfe2e5; padding: 6px 13px; }
        .markdown-body tr:nth-child(2n) { background-color: #f6f8fa; }
      `}} />
    </div>
  );
};

export default MarkdownToPDF;
