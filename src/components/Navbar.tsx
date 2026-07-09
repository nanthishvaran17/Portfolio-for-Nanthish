'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Search, ShieldAlert, Cpu } from 'lucide-react';
import AudioSystem from './ui/AudioSystem';
import { playKeyPress } from '@/utils/audio';

interface NavbarProps {
  onOpenPalette: () => void;
}

export default function Navbar({ onOpenPalette }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    playKeyPress();
    
    // Smooth scroll for anchors
    if (href.startsWith('#')) {
      const el = document.getElementById(href.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 select-none ${
        scrolled
          ? 'bg-cyber-bg/85 backdrop-blur-md border-b border-cyber-cyan/15 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-10">
          
          {/* Logo / Branding */}
          <Link
            href="/"
            onClick={() => handleLinkClick('#')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/35 flex items-center justify-center text-cyber-cyan group-hover:bg-cyber-cyan/20 group-hover:border-cyber-cyan transition-all duration-200">
              <Cpu className="w-4.5 h-4.5 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div className="font-display font-bold text-sm tracking-wider text-cyber-text">
              NANTHISH<span className="text-cyber-cyan">.DEV</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 font-mono text-xs text-cyber-slate">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith('#')) {
                    e.preventDefault();
                  }
                  handleLinkClick(link.href);
                }}
                className="hover:text-cyber-cyan transition-colors cursor-pointer duration-150 py-1 border-b border-transparent hover:border-cyber-cyan/30"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Tools: Sound, Search, Menu */}
          <div className="flex items-center gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => {
                onOpenPalette();
                playKeyPress();
              }}
              className="p-2 rounded-lg border border-cyber-cyan/20 bg-cyber-panel hover:bg-cyber-cyan/10 hover:border-cyber-cyan text-cyber-cyan transition-all duration-200 hidden sm:flex items-center gap-1.5 focus:outline-none"
              title="Search commands (Ctrl+K)"
            >
              <Search className="w-4 h-4" />
              <span className="text-[10px] font-mono text-cyber-cyan/50 font-bold border border-cyber-cyan/25 rounded px-1">⌘K</span>
            </button>

            {/* Sound Effects Controller */}
            <AudioSystem />

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                playKeyPress();
              }}
              className="lg:hidden p-2 rounded-lg border border-cyber-cyan/20 bg-cyber-panel text-cyber-cyan hover:bg-cyber-cyan/10 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bg-[#080B14]/98 border-b border-cyber-cyan/15 py-4 px-6 flex flex-col gap-4 font-mono text-sm text-center shadow-xl animate-in slide-in-from-top-4 duration-200 select-none">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.href.startsWith('#')) {
                  e.preventDefault();
                }
                handleLinkClick(link.href);
              }}
              className="py-2.5 hover:bg-cyber-cyan/5 text-cyber-slate hover:text-cyber-cyan border-b border-cyber-slate/5 transition-all rounded-lg"
            >
              {link.name}
            </a>
          ))}
          
          {/* Mobile Search Button */}
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenPalette();
              playKeyPress();
            }}
            className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-cyber-cyan/20 bg-cyber-panel hover:bg-cyber-cyan/10 text-cyber-cyan text-xs font-mono"
          >
            <Search className="w-4 h-4" />
            <span>COMMAND PALETTE</span>
          </button>
        </div>
      )}
    </nav>
  );
}
