'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Terminal, Volume2, Shield, User, Briefcase, GraduationCap, Award, Compass } from 'lucide-react';
import { playKeyPress, playSuccess } from '@/utils/audio';

interface CommandItem {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  onTriggerMatrix: () => void;
  onToggleSound: () => void;
}

export default function CommandPalette({ onTriggerMatrix, onToggleSound }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const paletteRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const commands: CommandItem[] = [
    {
      id: 'sec-about',
      name: 'Navigate to: About Me',
      category: 'Navigation',
      icon: <User className="w-4 h-4 text-cyber-cyan" />,
      action: () => scrollToSection('about')
    },
    {
      id: 'sec-skills',
      name: 'Navigate to: Tech Skills Matrix',
      category: 'Navigation',
      icon: <Compass className="w-4 h-4 text-cyber-cyan" />,
      action: () => scrollToSection('skills')
    },
    {
      id: 'sec-projects',
      name: 'Navigate to: Secure Engineering Projects',
      category: 'Navigation',
      icon: <Briefcase className="w-4 h-4 text-cyber-cyan" />,
      action: () => scrollToSection('projects')
    },
    {
      id: 'sec-edu',
      name: 'Navigate to: Education Timeline',
      category: 'Navigation',
      icon: <GraduationCap className="w-4 h-4 text-cyber-cyan" />,
      action: () => scrollToSection('education')
    },
    {
      id: 'sec-certs',
      name: 'Navigate to: Certifications Hub',
      category: 'Navigation',
      icon: <Shield className="w-4 h-4 text-cyber-cyan" />,
      action: () => scrollToSection('certifications')
    },
    {
      id: 'sec-achieve',
      name: 'Navigate to: Achievements Log',
      category: 'Navigation',
      icon: <Award className="w-4 h-4 text-cyber-cyan" />,
      action: () => scrollToSection('achievements')
    },
    {
      id: 'act-matrix',
      name: 'Trigger System Hack: Matrix Rain',
      category: 'Commands',
      icon: <Terminal className="w-4 h-4 text-cyber-violet" />,
      action: () => {
        onTriggerMatrix();
        setIsOpen(false);
      }
    },
    {
      id: 'act-audio',
      name: 'Toggle Sound Effects Feed',
      category: 'Commands',
      icon: <Volume2 className="w-4 h-4 text-cyber-violet" />,
      action: () => {
        onToggleSound();
        setIsOpen(false);
      }
    }
  ];

  const scrollToSection = (id: string) => {
    const routes: Record<string,string>={about:'/journey',education:'/journey',achievements:'/credentials',certifications:'/credentials',projects:'/projects'};
    if(routes[id]){window.location.assign(routes[id]);return;}
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle palette on Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key === 'j') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      // Close on Esc
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      playSuccess();
    }
  }, [isOpen]);

  const filteredCommands = commands.filter(cmd =>
    cmd.name.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredCommands.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      playKeyPress();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      playKeyPress();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filteredCommands[selectedIndex].action();
    }
  };

  if (!isOpen) {
    return (
      // Hidden trigger hint for users
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-cyber-cyan/20 bg-cyber-panel hover:bg-cyber-cyan/10 hover:border-cyber-cyan text-cyber-slate hover:text-cyber-cyan transition-all text-xs font-mono"
        title="Open Command Palette"
      >
        <Search className="w-3.5 h-3.5" />
        <span>Commands</span>
        <kbd className="bg-cyber-panel border border-cyber-cyan/30 px-1.5 py-0.5 rounded text-[10px] text-cyber-cyan">⌘J</kbd>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full z-50 flex items-start justify-center pt-24 px-4 bg-blue-900/25 backdrop-blur-sm select-none">
      <div
        onClick={() => setIsOpen(false)}
        className="absolute inset-0"
      />
      <div
        ref={paletteRef}
        className="w-full max-w-lg rounded-xl border border-cyber-cyan/30 bg-cyber-panel-glow shadow-2xl overflow-hidden relative z-10 animate-in fade-in slide-in-from-top-4 duration-200"
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 border-b border-cyber-cyan/15 bg-cyber-panel">
          <Search className="w-4.5 h-4.5 text-cyber-cyan shrink-0 animate-pulse" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or section..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
              playKeyPress();
            }}
            onKeyDown={handleKeyDown}
            className="w-full h-12 bg-transparent text-sm text-cyber-text outline-none border-none p-0 focus:ring-0 placeholder-cyber-slate font-mono"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="text-[10px] font-mono text-cyber-slate border border-cyber-slate/30 px-2 py-0.5 rounded hover:border-red-400 hover:text-red-400 transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-60 overflow-y-auto p-2 scrollbar-thin">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => (
              <div
                key={cmd.id}
                onClick={cmd.action}
                onMouseEnter={() => {
                  setSelectedIndex(idx);
                  playKeyPress();
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 font-mono text-xs ${
                  idx === selectedIndex
                    ? 'bg-cyber-cyan/15 text-cyber-cyan border-l-4 border-cyber-cyan shadow-sm shadow-cyber-cyan/5'
                    : 'text-cyber-slate hover:text-cyber-text hover:bg-blue-400/10 border-l-4 border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  {cmd.icon}
                  <span>{cmd.name}</span>
                </div>
                <span className="text-[10px] text-cyber-slate uppercase tracking-widest">
                  {cmd.category}
                </span>
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-xs text-cyber-slate font-mono">
              [ERROR] No matching commands found.
            </div>
          )}
        </div>

        {/* Info Footer */}
        <div className="bg-cyber-panel border-t border-cyber-cyan/15 p-2 px-4 flex justify-between items-center text-[10px] text-cyber-slate font-mono select-none">
          <span className="flex items-center gap-1">
            <span>↑↓</span> to navigate
          </span>
          <span className="flex items-center gap-1">
            <span>ENTER</span> to execute
          </span>
        </div>
      </div>
    </div>
  );
}
