import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { ArrowRight, Terminal } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  const lineVariants = {
    hidden: { y: "100%" },
    visible: { 
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-2 text-xs font-bold text-text-secondary uppercase tracking-widest">
              <span className="flex h-2 w-2 rounded-full bg-purple-bright animate-pulse" />
              ⚡ 10 Developer Tools • 100% Client-Side
            </div>
          </motion.div>

          {/* Heading */}
          <div className="relative mb-8">
            {/* Backlight/Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-purple-bright/20 blur-[120px] rounded-full -z-10 animate-pulse-glow" />
            
            <h1 className="text-5xl md:text-8xl font-black font-display tracking-tight text-white leading-[1.1] relative">
              {["Your", "devtool", "kit", "lives"].map((word, wordIdx) => (
                <span key={wordIdx} className="inline-block mr-[0.2em] whitespace-nowrap">
                  {word.split('').map((char, charIdx) => (
                    <motion.span
                      key={charIdx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ 
                        duration: 0.05, 
                        delay: (wordIdx * 5 + charIdx) * 0.04 + 0.3 
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
              <br />
              <span className="bg-gradient-to-r from-purple-bright via-accent-light to-purple-bright bg-clip-text text-transparent italic">
                { "here.".split('').map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ 
                      duration: 0.05, 
                      delay: (4 * 5 + i) * 0.04 + 0.6 
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8, times: [0, 0.5, 1], delay: 1.5 }}
                className="inline-block w-[4px] h-[0.8em] bg-purple-bright ml-2 align-middle"
              />
            </h1>
          </div>

          {/* Subtext */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-text-secondary max-w-2xl mb-12 leading-relaxed"
          >
            A premium collection of high-performance tools designed for the modern developer. 
            Privacy-first, blazing fast, and always open-source.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4">
            <Button size="lg" className="px-10" onClick={() => document.getElementById('tools').scrollIntoView({ behavior: 'smooth' })}>
              Explore Tools <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" size="lg" className="px-10">
              <Terminal size={18} /> View Source
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
