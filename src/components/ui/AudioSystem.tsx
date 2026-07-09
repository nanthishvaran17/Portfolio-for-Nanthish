'use client';

import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getAudioEnabled, setAudioEnabled, playSuccess } from '@/utils/audio';

export default function AudioSystem() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(getAudioEnabled());
  }, []);

  const handleToggle = () => {
    const nextState = !enabled;
    setEnabled(nextState);
    setAudioEnabled(nextState);
    if (nextState) {
      // Play confirmation sound
      setTimeout(() => {
        playSuccess();
      }, 50);
    }
  };

  return (
    <button
      onClick={handleToggle}
      className="p-2 rounded-lg border border-cyber-cyan/20 bg-cyber-panel hover:bg-cyber-cyan/10 hover:border-cyber-cyan transition-all duration-200 text-cyber-cyan flex items-center justify-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-cyber-cyan"
      title={enabled ? 'Mute Interface Sounds' : 'Unmute Interface Sounds'}
      aria-label="Toggle Sound Effects"
    >
      {enabled ? (
        <>
          <Volume2 className="w-4 h-4" />
          <span className="text-[10px] font-mono tracking-wider hidden sm:inline">AUDIO: ON</span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 text-cyber-slate" />
          <span className="text-[10px] font-mono tracking-wider text-cyber-slate hidden sm:inline">AUDIO: OFF</span>
        </>
      )}
    </button>
  );
}
