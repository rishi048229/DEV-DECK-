import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Unlock, Hash, Eye, EyeOff, ShieldAlert, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { encryptAES, decryptAES, hashText } from '../../lib/cryptoUtils';
import GlassPanel from '../../components/ui/GlassPanel';
import { Textarea } from '../../components/ui/Input';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/Tabs';
import CopyButton from '../../components/ui/CopyButton';
import Badge from '../../components/ui/Badge';
import toast from 'react-hot-toast';

const EncryptionTool = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('encrypt');
  const [input, setInput] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEncrypt = async () => {
    if (!input || !password) {
      toast.error('Please provide both input and password');
      return;
    }
    setLoading(true);
    try {
      const encrypted = await encryptAES(input, password);
      setResult(encrypted);
      toast.success('Text encrypted successfully');
    } catch (err) {
      toast.error('Encryption failed');
    }
    setLoading(false);
  };

  const handleDecrypt = async () => {
    if (!input || !password) {
      toast.error('Please provide both input and password');
      return;
    }
    setLoading(true);
    try {
      const decrypted = await decryptAES(input, password);
      setResult(decrypted);
      toast.success('Text decrypted successfully');
    } catch (err) {
      toast.error('Decryption failed. Check your password.');
    }
    setLoading(false);
  };

  const handleHash = async (algo) => {
    if (!input) return;
    setLoading(true);
    const hash = await hashText(input, algo);
    setResult(hash);
    setLoading(false);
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
            Encryption <span className="text-purple-bright">Tool.</span>
          </h1>
          <p className="text-text-secondary">Secure your data with industry-standard encryption and hashing algorithms.</p>
        </div>
      </div>

      <div className="bg-purple-bright/5 border border-purple-bright/20 rounded-2xl p-6 mb-12 flex items-start gap-4">
        <ShieldAlert className="text-purple-bright shrink-0" size={24} />
        <div>
          <h4 className="text-white font-bold mb-1 uppercase text-xs tracking-widest">Security Disclaimer</h4>
          <p className="text-text-secondary text-sm">
            This tool uses the browser's native Web Crypto API for all operations. Data is processed entirely on your device and never sent to any server. 
            However, this tool is intended for development and educational use. Always use established security protocols for production data.
          </p>
        </div>
      </div>

      <Tabs defaultValue="encrypt" className="w-full" onValueChange={(val) => { setActiveTab(val); setResult(''); }}>
        <TabsList className="mb-8">
          <TabsTrigger value="encrypt" className="gap-2"><Lock size={14} /> Encrypt</TabsTrigger>
          <TabsTrigger value="decrypt" className="gap-2"><Unlock size={14} /> Decrypt</TabsTrigger>
          <TabsTrigger value="hash" className="gap-2"><Hash size={14} /> Hashing</TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <GlassPanel className="space-y-6">
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted">
                  {activeTab === 'decrypt' ? 'Encrypted Text (Hex)' : 'Plain Text Input'}
                </label>
                <Textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={activeTab === 'decrypt' ? "Paste encrypted hex string here..." : "Enter text to process..."}
                  className="h-40"
                />
              </div>

              {activeTab !== 'hash' && (
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Master Password / Key</label>
                  <div className="relative">
                    <Input 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Strong secret key..."
                      className="pr-12"
                    />
                    <button 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'encrypt' && (
                <Button onClick={handleEncrypt} className="w-full" disabled={loading}>
                  {loading ? 'Processing...' : 'Encrypt with AES-256-GCM'}
                </Button>
              )}
              {activeTab === 'decrypt' && (
                <Button onClick={handleDecrypt} className="w-full" disabled={loading}>
                  {loading ? 'Processing...' : 'Decrypt with AES-256-GCM'}
                </Button>
              )}
              {activeTab === 'hash' && (
                <div className="grid grid-cols-2 gap-3">
                  {['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'].map(algo => (
                    <Button key={algo} variant="secondary" onClick={() => handleHash(algo)} disabled={loading}>
                      {algo}
                    </Button>
                  ))}
                </div>
              )}
            </GlassPanel>
          </div>

          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result-present"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-6"
                >
                  <GlassPanel className="relative">
                    <div className="absolute top-4 right-4 flex gap-2">
                      <CopyButton text={result} />
                    </div>
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted block mb-4">Output Result</label>
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5 font-mono text-sm break-all leading-relaxed text-purple-bright min-h-[160px]">
                      {result}
                    </div>
                  </GlassPanel>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center shrink-0">
                      <AlertCircle size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">Success!</p>
                      <p className="text-text-secondary text-xs">Copy the result above for your records.</p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-white/5 rounded-3xl"
                >
                  <Lock size={48} className="text-text-muted mb-6" />
                  <h3 className="text-xl font-bold text-white mb-2">Awaiting Input</h3>
                  <p className="text-text-secondary max-w-xs">
                    Configure your encryption settings and click process to see the results here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Tabs>
    </div>
  );
};

export default EncryptionTool;
