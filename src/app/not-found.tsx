'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col justify-center items-center px-4 py-12 relative z-10 min-h-screen text-center font-mono terminal-scanlines select-none bg-[#080B14]">
      
      {/* Decrypting glitch container */}
      <div className="cyber-panel p-8 max-w-md w-full rounded-2xl border border-red-500/30 shadow-lg shadow-red-500/5 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Security Alert Header */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500 animate-pulse">
            <ShieldAlert className="w-8 h-8" />
          </div>
        </div>

        <h1 className="text-2xl font-bold font-display text-red-400 mb-2 tracking-wider">
          [ERROR 404: ADDR_NOT_FOUND]
        </h1>
        
        <div className="h-px bg-red-500/20 my-4" />

        <div className="text-left space-y-3 text-xs text-cyber-slate mb-6">
          <p className="leading-relaxed">
            <span className="text-red-400 font-bold">INFO:</span> The requested address does not exist on this sub-network. It may have been quarantined, moved, or deleted.
          </p>
          <div className="p-3 rounded bg-black/40 border border-red-500/10 font-mono text-[10px] text-red-400/80 leading-relaxed">
            SYSTEM_LOG: STATUS_ISOLATED <br />
            VECTOR_TARGET: null_pointer <br />
            SECURITY_ACTION: ROUTE_BLOCKED
          </div>
        </div>

        {/* Back Home Button */}
        <Link
          href="/"
          onClick={() => playKeyPress()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-cyber-cyan/30 bg-cyber-cyan/5 hover:bg-cyber-cyan/15 hover:border-cyber-cyan text-cyber-cyan text-xs font-mono transition-all duration-200 hover:scale-105"
        >
          <ArrowLeft className="w-4 h-4" />
          RETURN TO SAFE ZONE
        </Link>
      </div>

      <div className="mt-8 text-[10px] text-cyber-slate/30 uppercase tracking-widest">
        Nanthish S // Cybersecurity Operations Command
      </div>
    </div>
  );
}
