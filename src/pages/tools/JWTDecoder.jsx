import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Key, Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassPanel from '../../components/ui/GlassPanel';
import { Textarea } from '../../components/ui/Input';
import CodeBlock from '../../components/ui/CodeBlock';
import Badge from '../../components/ui/Badge';

const JWTDecoder = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState('');
  const [decoded, setDecoded] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setDecoded(null);
      setError('');
      return;
    }

    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid JWT format (must have 3 parts)');
      }

      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));
      const signature = parts[2];

      setDecoded({ header, payload, signature });
      setError('');
    } catch (err) {
      setError(err.message);
      setDecoded(null);
    }
  }, [token]);

  const isExpired = (exp) => {
    if (!exp) return false;
    return Date.now() >= exp * 1000;
  };

  const formatDate = (seconds) => {
    return new Date(seconds * 1000).toLocaleString();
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

      <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4">
        JWT <span className="text-purple-bright">Decoder.</span>
      </h1>
      <p className="text-text-secondary mb-12">Decode and inspect JSON Web Tokens locally in your browser.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Panel */}
        <div className="space-y-6">
          <GlassPanel className="h-full">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-4 flex items-center gap-2">
              <Key size={16} /> Encoded Token
            </h3>
            <Textarea 
              placeholder="Paste your JWT here..."
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="h-[400px] font-mono text-xs leading-relaxed border-purple-bright/20 focus:border-purple-bright"
            />
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-3"
              >
                <AlertTriangle size={18} />
                {error}
              </motion.div>
            )}
          </GlassPanel>
        </div>

        {/* Decoded Panel */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {decoded ? (
              <motion.div
                key="decoded"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
                    <Shield size={14} className="text-purple-bright" /> Header (Algorithm & Token Type)
                  </h3>
                  <CodeBlock 
                    code={JSON.stringify(decoded.header, null, 2)} 
                    language="json" 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
                      <Shield size={14} className="text-blue-400" /> Payload (Data)
                    </h3>
                    {decoded.payload.exp && (
                      isExpired(decoded.payload.exp) ? (
                        <Badge variant="red" className="animate-pulse">Expired</Badge>
                      ) : (
                        <Badge variant="green">Active</Badge>
                      )
                    )}
                  </div>
                  <CodeBlock 
                    code={JSON.stringify(decoded.payload, null, 2)} 
                    language="json" 
                  />
                  
                  {decoded.payload.exp && (
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-bold text-text-muted uppercase mb-1">Issued At (iat)</p>
                        <p className="text-sm text-white">{formatDate(decoded.payload.iat)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-text-muted uppercase mb-1">Expiration (exp)</p>
                        <p className="text-sm text-white">{formatDate(decoded.payload.exp)}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
                    <Shield size={14} className="text-text-muted" /> Signature
                  </h3>
                  <div className="p-6 rounded-xl bg-white/5 border border-white/5 border-dashed break-all text-xs font-mono text-text-muted leading-relaxed">
                    HMACSHA256(<br/>
                    &nbsp;&nbsp;base64UrlEncode(header) + "." +<br/>
                    &nbsp;&nbsp;base64UrlEncode(payload),<br/>
                    &nbsp;&nbsp;<span className="text-purple-bright">your-256-bit-secret</span><br/>
                    )
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-white/5 rounded-3xl"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-text-muted mb-6">
                  <Shield size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Awaiting Token</h3>
                <p className="text-text-secondary max-w-xs">
                  Paste a valid JWT in the input field to see its decoded contents.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default JWTDecoder;
