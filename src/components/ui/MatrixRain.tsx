'use client';

import React, { useEffect, useRef } from 'react';
import { playAlert } from '@/utils/audio';

interface MatrixRainProps {
  isActive: boolean;
  onClose: () => void;
}

export default function MatrixRain({ isActive, onClose }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isActive) return;

    // Trigger alert sound on activation
    playAlert();

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Characters list (katakana, binary, cyber symbols)
    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ*#$@&%+-=<>{}[]/\\';
    const charArr = chars.split('');

    const fontSize = 16;
    const columns = Math.ceil(canvas.width / fontSize);

    // Initial drops y-coordinates
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100; // Start offscreen
    }

    const draw = () => {
      // Semi-transparent black background to create trail effect
      ctx.fillStyle = 'rgba(8, 11, 20, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const char = charArr[Math.floor(Math.random() * charArr.length)];

        // Alternate colors: cyan accent, green default, white head
        if (Math.random() > 0.98) {
          ctx.fillStyle = '#ffffff'; // White head of the stream
        } else if (Math.random() > 0.85) {
          ctx.fillStyle = '#3b82f6'; // Muted blue
        } else {
          ctx.fillStyle = '#22d3ee'; // Cyber cyan
        }

        // Draw character
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(char, x, y);

        // Reset drop to top once it goes past screen boundary
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Increment drop position
        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    // ESC key closes matrix
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isActive, onClose]);

  if (!isActive) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 w-full h-full z-50 bg-cyber-panel cursor-pointer flex flex-col justify-between"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      
      {/* Banner info */}
      <div className="relative z-10 p-4 w-full bg-cyber-panel border-b border-cyber-cyan/10 backdrop-blur-sm flex justify-between items-center text-xs font-mono text-cyber-cyan select-none pointer-events-none">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          SYSTEM OVERRIDE ACTIVE
        </span>
        <span className="animate-pulse">CLICK SCREEN OR PRESS 'ESC' TO ABORT</span>
      </div>

      <div className="relative z-10 p-4 w-full text-center text-[10px] font-mono text-cyber-slate/50 select-none pointer-events-none">
        AUTHENTICATED CONNECTION // NANTHISH_S.SYS // TERMINAL SIMULATOR v1.0
      </div>
    </div>
  );
}
