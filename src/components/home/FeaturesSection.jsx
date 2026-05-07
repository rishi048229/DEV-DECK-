import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Moon, Package, Target, Repeat } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-bright/20 hover:bg-white/[0.07] transition-all group"
    >
      <div className="w-12 h-12 rounded-xl bg-purple-bright/10 text-purple-bright flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: Zap,
      title: "Instant Processing",
      description: "Blazing fast tools that execute locally in your browser. No loading bars, no waiting."
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data never leaves your device. We process everything locally for maximum security."
    },
    {
      icon: Moon,
      title: "Always Dark",
      description: "A premium dark interface designed for developers who work late and appreciate aesthetics."
    },
    {
      icon: Package,
      title: "Works Offline",
      description: "Once loaded, most tools work completely offline. Your toolkit is always with you."
    },
    {
      icon: Target,
      title: "No Clutter",
      description: "Clean, focused interfaces without ads or unnecessary distractions. Just the tools you need."
    },
    {
      icon: Repeat,
      title: "Free Forever",
      description: "No subscriptions, no accounts. All tools are open and free to use for everyone."
    }
  ];

  return (
    <section id="about" className="py-32 relative z-10 bg-bg-secondary/50 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black font-display text-white mb-6">
            Designed for <span className="text-purple-bright">Developers.</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            We've built the tools we always wanted to use. Minimal, fast, and secure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
