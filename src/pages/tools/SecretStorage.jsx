import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Eye, EyeOff, Plus, Trash2, Key, Search, FileLock, Lock, Unlock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { encryptAES, decryptAES } from '../../lib/cryptoUtils';
import GlassPanel from '../../components/ui/GlassPanel';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import CopyButton from '../../components/ui/CopyButton';
import Badge from '../../components/ui/Badge';
import toast from 'react-hot-toast';

const SecretStorage = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [secrets, setSecrets] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newValue, setNewValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showValues, setShowValues] = useState({});

  useEffect(() => {
    if (isUnlocked) {
      loadSecrets();
    }
  }, [isUnlocked]);

  const loadSecrets = () => {
    const stored = localStorage.getItem('dev-deck-secrets');
    if (stored) {
      try {
        // Here we just store the encrypted metadata, the actual decryption happens per item
        setSecrets(JSON.parse(stored));
      } catch (err) {
        setSecrets([]);
      }
    }
  };

  const handleUnlock = async () => {
    if (!password) {
      toast.error('Please enter your master password');
      return;
    }
    // We'll use a test string to verify the password
    const test = localStorage.getItem('dev-deck-secrets-verify');
    if (test) {
      try {
        await decryptAES(test, password);
        setIsUnlocked(true);
        toast.success('Access Granted');
      } catch (err) {
        toast.error('Invalid Master Password');
      }
    } else {
      // First time setup
      const encrypted = await encryptAES('verify', password);
      localStorage.setItem('dev-deck-secrets-verify', encrypted);
      setIsUnlocked(true);
      toast.success('Master password set successfully');
    }
  };

  const addSecret = async () => {
    if (!newTitle || !newValue) return;
    try {
      const encryptedValue = await encryptAES(newValue, password);
      const newSecret = {
        id: Date.now(),
        title: newTitle,
        value: encryptedValue,
        createdAt: new Date().toISOString()
      };
      const updated = [...secrets, newSecret];
      setSecrets(updated);
      localStorage.setItem('dev-deck-secrets', JSON.stringify(updated));
      setNewTitle('');
      setNewValue('');
      toast.success('Secret stored securely');
    } catch (err) {
      toast.error('Failed to encrypt secret');
    }
  };

  const deleteSecret = (id) => {
    const updated = secrets.filter(s => s.id !== id);
    setSecrets(updated);
    localStorage.setItem('dev-deck-secrets', JSON.stringify(updated));
    toast.success('Secret removed');
  };

  const toggleValue = async (id, encryptedValue) => {
    if (showValues[id]) {
      setShowValues(prev => ({ ...prev, [id]: null }));
    } else {
      try {
        const decrypted = await decryptAES(encryptedValue, password);
        setShowValues(prev => ({ ...prev, [id]: decrypted }));
      } catch (err) {
        toast.error('Decryption failed');
      }
    }
  };

  const filteredSecrets = secrets.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isUnlocked) {
    return (
      <div className="pt-32 pb-20 px-4 max-w-xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center w-full"
        >
          <div className="w-20 h-20 bg-purple-bright/10 rounded-full flex items-center justify-center mx-auto mb-8 text-purple-bright">
            <Lock size={40} />
          </div>
          <h1 className="text-3xl font-black font-display text-white mb-4">Storage Locked.</h1>
          <p className="text-text-secondary mb-12">Enter your master password to access your secure vault. Data is stored locally and encrypted using AES-256-GCM.</p>
          
          <GlassPanel className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted text-left block">Master Password</label>
              <Input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="text-center text-xl tracking-widest"
                onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
              />
            </div>
            <Button onClick={handleUnlock} className="w-full h-14">
              Unlock Vault <Unlock size={18} />
            </Button>
          </GlassPanel>
        </motion.div>
      </div>
    );
  }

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
            Secret <span className="text-purple-bright">Storage.</span>
          </h1>
          <p className="text-text-secondary">A local-first, encrypted vault for your sensitive developer keys and snippets.</p>
        </div>
        <Button variant="secondary" onClick={() => setIsUnlocked(false)}>
          <Lock size={18} /> Lock Vault
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add New */}
        <div className="lg:col-span-1">
          <GlassPanel className="space-y-6 sticky top-32">
            <h3 className="font-bold text-white uppercase text-xs tracking-widest flex items-center gap-2">
              <Plus size={16} /> New Secret
            </h3>
            <div className="space-y-4">
              <Input 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Secret Title (e.g. Stripe API Key)"
                label="Label"
              />
              <Textarea 
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                placeholder="Paste sensitive data here..."
                label="Value"
                className="h-32"
              />
              <Button onClick={addSecret} className="w-full">
                Store Encrypted
              </Button>
            </div>
          </GlassPanel>
        </div>

        {/* List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search secrets..."
              className="pl-12 h-14"
            />
          </div>

          <div className="space-y-4">
            {filteredSecrets.length === 0 ? (
              <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-3xl">
                <FileLock size={48} className="text-text-muted mx-auto mb-4" />
                <p className="text-text-secondary">No secrets found matching your search.</p>
              </div>
            ) : (
              filteredSecrets.map(secret => (
                <motion.div
                  key={secret.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-colors"
                >
                  <div className="p-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-bright/10 text-purple-bright flex items-center justify-center">
                        <Key size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{secret.title}</h4>
                        <p className="text-[10px] text-text-muted uppercase tracking-widest">
                          Added {new Date(secret.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => toggleValue(secret.id, secret.value)}>
                        {showValues[secret.id] ? <EyeOff size={18} /> : <Eye size={18} />}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-500/10" onClick={() => deleteSecret(secret.id)}>
                        <Trash2 size={18} />
                      </Button>
                    </div>
                  </div>
                  
                  <AnimatePresence>
                    {showValues[secret.id] && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-white/5 bg-black/20 p-6"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <code className="text-purple-bright font-mono text-sm break-all">
                            {showValues[secret.id]}
                          </code>
                          <CopyButton text={showValues[secret.id]} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecretStorage;
