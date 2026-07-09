'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Education from '@/components/sections/Education';
import Certifications from '@/components/sections/Certifications';
import Achievements from '@/components/sections/Achievements';
import GithubDashboard from '@/components/sections/GithubDashboard';
import CodingProfiles from '@/components/sections/CodingProfiles';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import MatrixRain from '@/components/ui/MatrixRain';
import CommandPalette from '@/components/ui/CommandPalette';
import ChatBotWidget from '@/components/ui/ChatBotWidget';
import { getAudioEnabled, setAudioEnabled } from '@/utils/audio';

export default function Home() {
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [audioState, setAudioState] = useState(false);

  // Initialize sound setting state
  useEffect(() => {
    setAudioState(getAudioEnabled());
  }, []);

  const handleToggleSound = () => {
    const nextState = !audioState;
    setAudioState(nextState);
    setAudioEnabled(nextState);
  };

  const handleOpenPalette = () => {
    setIsPaletteOpen(true);
  };

  return (
    <main className="w-full min-h-screen relative flex flex-col justify-between">
      
      {/* 1. Matrix digital rain overlay */}
      <MatrixRain isActive={isMatrixActive} onClose={() => setIsMatrixActive(false)} />

      {/* 2. Keyboard shortcut Command palette */}
      {isPaletteOpen && (
        <CommandPalette
          onTriggerMatrix={() => setIsMatrixActive(true)}
          onToggleSound={handleToggleSound}
        />
      )}
      
      {/* Navbar - fixed positioned, full width */}
      <Navbar onOpenPalette={handleOpenPalette} />

      {/* 3. Sections contents flow */}
      <div className="flex-1 flex flex-col">
        {/* Landing Hero */}
        <Hero onTriggerMatrix={() => setIsMatrixActive(true)} />

        {/* Professional Profile */}
        <About />

        {/* Technical Stack */}
        <Skills />

        {/* Case Projects */}
        <Projects />

        {/* Education Timeline */}
        <Education />

        {/* Certifications Hub */}
        <Certifications />

        {/* Achievements Log */}
        <Achievements />

        {/* GitHub Contribution metrics */}
        <GithubDashboard />

        {/* Algorithmic LeetCode metrics */}
        <CodingProfiles />

        {/* Contact coordinates */}
        <Contact />
      </div>

      {/* 4. ChatBot floating widget assistant */}
      <ChatBotWidget />

      {/* 5. Copyright footers */}
      <Footer />

    </main>
  );
}
