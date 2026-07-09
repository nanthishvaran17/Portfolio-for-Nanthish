'use client';

import React, { useState, useEffect, useRef } from 'react';
import { playKeyPress, playEnterPress, playSuccess, playAlert } from '@/utils/audio';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

interface TerminalProps {
  onTriggerMatrix: () => void;
  compact?: boolean;
}

export default function Terminal({ onTriggerMatrix, compact = false }: TerminalProps) {
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isBooting, setIsBooting] = useState(true);
  const [bootStep, setBootStep] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const bootLines = [
    { text: 'guest@nanthish:~$ whoami', delay: 1000 },
    { text: 'nanthish_s · Cyber Security Student & Full Stack Developer', delay: 600 },
    { text: 'guest@nanthish:~$ ./network_probe.sh', delay: 1200 },
    { text: '[SYSTEM] Initializing port scanning vectors...', delay: 400 },
    { text: '[SYSTEM] Bypassing secure firewall channels...', delay: 500 },
    { text: '[SUCCESS] Port status: 22/SSH [OPEN] · 80/HTTP [OPEN] · 443/HTTPS [OPEN]', delay: 600 },
    { text: '[SUCCESS] System decodes: AUTHENTICATION OK // Nanthish_S.dev', delay: 400 },
    { text: 'Type "help" to see available terminal commands.', delay: 200 }
  ];

  // Auto boot sequence
  useEffect(() => {
    if (bootStep < bootLines.length) {
      const line = bootLines[bootStep];
      const timer = setTimeout(() => {
        const lineType = line.text.startsWith('guest@') 
          ? 'input' 
          : line.text.includes('[SUCCESS]') 
            ? 'success' 
            : line.text.includes('[SYSTEM]') 
              ? 'system' 
              : 'output';
        
        setHistory(prev => [...prev, { text: line.text, type: lineType }]);
        
        // Sound feedback on boot typing
        if (lineType === 'input') {
          playEnterPress();
        } else {
          playKeyPress();
        }
        
        setBootStep(prev => prev + 1);
      }, line.delay);
      return () => clearTimeout(timer);
    } else {
      setIsBooting(false);
      playSuccess();
    }
  }, [bootStep]);

  // Scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    playKeyPress();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const command = inputValue.trim();
      setInputValue('');
      playEnterPress();
      processCommand(command);
    }
  };

  const processCommand = (cmd: string) => {
    const trimmed = cmd.toLowerCase().trim();
    const newLines: TerminalLine[] = [{ text: `guest@nanthish:~$ ${cmd}`, type: 'input' }];

    if (!trimmed) {
      setHistory(prev => [...prev, ...newLines]);
      return;
    }

    switch (trimmed) {
      case 'help':
        newLines.push(
          { text: 'Available commands:', type: 'system' },
          { text: '  about      - Display background details on Nanthish S', type: 'output' },
          { text: '  skills     - List technical capabilities & frameworks', type: 'output' },
          { text: '  projects   - Show recent secure engineering projects', type: 'output' },
          { text: '  contact    - Print LinkedIn & email coordinates', type: 'output' },
          { text: '  matrix     - Trigger screen-wide matrix rain overlay', type: 'output' },
          { text: '  clear      - Wipe screen buffer history', type: 'output' },
          { text: '  sudo       - Execute operations with root permissions', type: 'output' }
        );
        break;
      case 'about':
        newLines.push(
          { text: 'Nanthish S — III Year Cyber Security & Full Stack Student', type: 'success' },
          { text: 'College: Nandha Engineering College (Erode, India)', type: 'output' },
          { text: 'Focus: Building secure applications, cloud networking, and AI systems.', type: 'output' },
          { text: 'Goal: Designing advanced AI-driven defensive security operations.', type: 'output' }
        );
        break;
      case 'skills':
        newLines.push(
          { text: 'Core Skills Matrix:', type: 'success' },
          { text: '  Programming    - Python, Java, C, JS, SQL', type: 'output' },
          { text: '  Cyber Security - Kali Linux, Nmap, Wireshark, Burp, OWASP 10', type: 'output' },
          { text: '  Web Apps       - React, Next.js, Node.js, Express, MongoDB, CSS Grid', type: 'output' },
          { text: '  AI / ML        - Generative AI prompts, ML, Scikit-learn', type: 'output' }
        );
        break;
      case 'projects':
        newLines.push(
          { text: 'Featured Engineering Artifacts:', type: 'success' },
          { text: '  1. AI Career Advisory System - Next.js roadmap & gap analyser', type: 'output' },
          { text: '  2. CyberShield IDS          - Machine learning packet scanner', type: 'output' },
          { text: '  3. SecureVault Pass Manager - Zero-knowledge local crypt manager', type: 'output' },
          { text: 'Type "projects" inside the page interface for full case studies.', type: 'system' }
        );
        break;
      case 'contact':
        newLines.push(
          { text: 'Connect Channels:', type: 'success' },
          { text: '  Email    : nanthishvaran17@gmail.com', type: 'output' },
          { text: '  GitHub   : github.com/nanthishvaran17', type: 'output' },
          { text: '  LinkedIn : linkedin.com/in/nanthish-s-cybersec (placeholder)', type: 'output' }
        );
        break;
      case 'matrix':
        newLines.push({ text: 'Accessing root override... Loading Matrix Rain...', type: 'system' });
        setTimeout(() => {
          onTriggerMatrix();
        }, 500);
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'sudo':
        playAlert();
        newLines.push(
          { text: '[WARNING] Administrative escalation requested.', type: 'error' },
          { text: 'Attempting connection override... Authentication Granted.', type: 'system' },
          { text: 'Welcome root! Current threat status: 0 exploits found.', type: 'success' }
        );
        break;
      default:
        newLines.push({
          text: `bash: command not found: ${cmd}. Type "help" for options.`,
          type: 'error'
        });
    }

    setHistory(prev => [...prev, ...newLines]);
  };

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div
      onClick={focusInput}
      className={`w-full ${
        compact ? 'h-64' : 'h-80 md:h-[400px]'
      } rounded-xl border border-cyber-cyan/15 bg-black/75 shadow-lg shadow-black/60 flex flex-col overflow-hidden font-mono text-xs md:text-sm text-cyan-400 select-none terminal-scanlines`}
    >
      {/* Terminal Title Bar */}
      <div className="w-full h-8 bg-[#0D1220] border-b border-cyber-cyan/15 px-3 flex justify-between items-center select-none shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="text-[10px] text-cyber-slate uppercase tracking-wider font-semibold">
          Terminal - nanthish@cse-cyber: ~
        </div>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Output Console Buffer */}
      <div
        ref={containerRef}
        className="flex-1 p-3 overflow-y-auto space-y-1.5 scrollbar-thin text-left"
      >
        {history.map((line, idx) => {
          let colorClass = 'text-cyber-text';
          if (line.type === 'input') colorClass = 'text-cyber-cyan font-bold';
          if (line.type === 'error') colorClass = 'text-red-400 font-bold';
          if (line.type === 'success') colorClass = 'text-green-400 font-medium';
          if (line.type === 'system') colorClass = 'text-purple-400 font-medium';

          return (
            <div key={idx} className={`${colorClass} whitespace-pre-wrap leading-relaxed`}>
              {line.text}
            </div>
          );
        })}

        {/* Input prompt line */}
        {!isBooting && (
          <div className="flex items-center text-cyber-cyan">
            <span className="shrink-0 font-bold mr-2">guest@nanthish:~$</span>
            <div className="relative flex-1 min-w-0">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent border-none outline-none text-cyber-cyan focus:ring-0 p-0 m-0 caret-transparent absolute inset-0 z-10"
                autoFocus
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                disabled={isBooting}
              />
              {/* Custom blinking caret */}
              <div className="pointer-events-none select-none flex items-center h-5">
                <span>{inputValue}</span>
                <span className="w-2 h-4 bg-cyber-cyan ml-0.5 animate-cursor-blink" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
