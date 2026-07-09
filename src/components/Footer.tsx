'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Shield } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    playKeyPress();
  };

  return (
    <footer className="w-full border-t border-cyber-cyan/15 bg-black/60 backdrop-blur-md select-none shrink-0 py-8 relative z-20 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left: Branding & Encryption Notice */}
        <div className="flex flex-col gap-2 text-center md:text-left">
          <div className="text-cyber-text font-bold tracking-wider">
            NANTHISH S // III YEAR CSE (CYBER SECURITY)
          </div>
          <div className="flex items-center justify-center md:justify-start gap-1.5 text-[10px] text-cyber-slate">
            <Shield className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
            <span>ENCRYPTED PORTFOLIO FEED // TLS v1.3</span>
          </div>
        </div>

        {/* Center: Social Links */}
        <div className="flex gap-4">
          <a
            href="https://github.com/nanthishvaran17"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playKeyPress()}
            className="w-8 h-8 rounded-lg border border-cyber-cyan/20 bg-cyber-panel hover:bg-cyber-cyan/15 hover:border-cyber-cyan text-cyber-cyan flex items-center justify-center transition-all duration-200"
            title="GitHub Link"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/nanthish-s-cybersec" // Placeholder
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playKeyPress()}
            className="w-8 h-8 rounded-lg border border-cyber-cyan/20 bg-cyber-panel hover:bg-cyber-cyan/15 hover:border-cyber-cyan text-cyber-cyan flex items-center justify-center transition-all duration-200"
            title="LinkedIn Link"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:nanthishvaran17@gmail.com"
            onClick={() => playKeyPress()}
            className="w-8 h-8 rounded-lg border border-cyber-cyan/20 bg-cyber-panel hover:bg-cyber-cyan/15 hover:border-cyber-cyan text-cyber-cyan flex items-center justify-center transition-all duration-200"
            title="Email Address"
            aria-label="Email Nanthish"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right: Scroll to Top & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <span className="text-[10px] text-cyber-slate text-center sm:text-right">
            © {new Date().getFullYear()} NANTHISH_S. ALL RIGHTS SECURED.
          </span>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg border border-cyber-cyan/20 bg-cyber-panel hover:bg-cyber-cyan/15 hover:border-cyber-cyan text-cyber-cyan flex items-center justify-center transition-all duration-200"
            title="Back to Top"
            aria-label="Scroll Back to Top"
          >
            <ArrowUp className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </footer>
  );
}
