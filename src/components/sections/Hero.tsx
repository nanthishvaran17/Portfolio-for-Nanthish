'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, ArrowRight, Github, Linkedin, Cpu } from 'lucide-react';
import Terminal from '../ui/Terminal';
import { playKeyPress } from '@/utils/audio';

interface HeroProps {
  onTriggerMatrix: () => void;
}

export default function Hero({ onTriggerMatrix }: HeroProps) {
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const handleCTAClick = (targetId: string) => {
    playKeyPress();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden select-none z-10">
      
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.04),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_75%,rgba(139,92,246,0.03),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Copywriting Details */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col text-left space-y-6"
        >
          {/* Security badge tag */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 w-fit"
          >
            <Shield className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
            <span className="text-[10px] font-mono text-cyber-cyan uppercase tracking-widest font-semibold">
              CSE: CYBER SECURITY SPECIALIST
            </span>
          </motion.div>

          {/* Core Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl font-extrabold font-display leading-[1.1] text-cyber-text"
          >
            Nanthish S
            <span className="block text-2xl sm:text-3xl font-medium text-cyber-cyan mt-2 font-mono">
              [SYSTEM_STATUS: ACTIVE]
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-cyber-slate font-sans max-w-xl leading-relaxed"
          >
            "Building Secure Digital Solutions with Artificial Intelligence and Modern Web Technologies." I design, audit, and deploy full-stack systems built to resist threat vectors.
          </motion.p>

          {/* Hero Statistics Indicators */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-4 border-y border-cyber-cyan/10 py-4 max-w-md font-mono text-center lg:text-left"
          >
            <div>
              <div className="text-lg font-bold text-cyber-cyan">III Year</div>
              <div className="text-[10px] text-cyber-slate uppercase tracking-wider">Academic Year</div>
            </div>
            <div>
              <div className="text-lg font-bold text-cyber-cyan">8.42</div>
              <div className="text-[10px] text-cyber-slate uppercase tracking-wider">Current CGPA</div>
            </div>
            <div>
              <div className="text-lg font-bold text-cyber-cyan">4+</div>
              <div className="text-[10px] text-cyber-slate uppercase tracking-wider">Secured Projects</div>
            </div>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 items-center"
          >
            {/* CTA 1: View work */}
            <button
              onClick={() => handleCTAClick('projects')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan hover:bg-cyber-cyan/20 hover:scale-105 transition-all text-xs font-mono font-bold"
            >
              EXPLORE ARTIFACTS
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* CTA 2: Download Resume */}
            <a
              href="/resume.pdf"
              download
              onClick={() => playKeyPress()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-cyber-slate/30 bg-cyber-panel text-cyber-slate hover:text-cyber-text hover:border-cyber-cyan hover:scale-105 transition-all text-xs font-mono"
            >
              <FileText className="w-4 h-4" />
              DOWNLOAD RESUME
            </a>
          </motion.div>

          {/* Quick social links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 text-cyber-slate"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyber-slate/50">SECURE_CONNECT:</span>
            <a
              href="https://github.com/nanthishvaran17"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playKeyPress()}
              className="hover:text-cyber-cyan transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://linkedin.com/in/nanthish-s-cybersec" // Placeholder
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playKeyPress()}
              className="hover:text-cyber-cyan transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Embedded Signature Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="lg:col-span-6 w-full"
        >
          <div className="relative">
            {/* Cyber Glow Accents around Terminal */}
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyber-cyan/20 to-cyber-violet/10 blur-md opacity-75 pointer-events-none" />
            
            {/* Terminal Component */}
            <Terminal onTriggerMatrix={onTriggerMatrix} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
