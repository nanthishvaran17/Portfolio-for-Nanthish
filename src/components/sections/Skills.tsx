'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillsData, Skill } from '@/data/portfolioData';
import { Shield, Code, Globe, Bot, Settings, Info } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'programming' | 'security' | 'web' | 'ai' | 'tools'>('all');

  const filterOptions = [
    { label: 'ALL SKILLS', value: 'all' },
    { label: 'CYBER SECURITY', value: 'security' },
    { label: 'WEB DEV', value: 'web' },
    { label: 'AI/ML', value: 'ai' },
    { label: 'PROGRAMMING', value: 'programming' },
    { label: 'TOOLS', value: 'tools' }
  ];

  const handleFilterChange = (val: any) => {
    setActiveFilter(val);
    playKeyPress();
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'security':
        return <Shield className="w-4 h-4 text-cyber-cyan" />;
      case 'web':
        return <Globe className="w-4 h-4 text-cyber-cyan" />;
      case 'ai':
        return <Bot className="w-4 h-4 text-cyber-cyan" />;
      case 'programming':
        return <Code className="w-4 h-4 text-cyber-cyan" />;
      default:
        return <Settings className="w-4 h-4 text-cyber-cyan" />;
    }
  };

  const filteredSkills = activeFilter === 'all'
    ? skillsData
    : skillsData.filter(s => s.category === activeFilter);

  return (
    <section id="skills" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_02: TECH_CAPABILITIES
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            Technical Stack Matrix
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleFilterChange(opt.value)}
              className={`px-4 py-2 text-xs font-mono border rounded-lg transition-all duration-200 cursor-pointer ${
                activeFilter === opt.value
                  ? 'border-cyber-cyan bg-cyber-cyan/15 text-cyber-cyan shadow-sm shadow-cyber-cyan/10 font-bold scale-105'
                  : 'border-cyber-cyan/10 bg-cyber-panel text-cyber-slate hover:text-cyber-text hover:border-cyber-cyan/30'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.3, delay: (idx % 6) * 0.05 }}
              className="cyber-panel p-5 rounded-xl border border-cyber-cyan/10 hover:border-cyber-cyan/35 hover:shadow-md hover:shadow-cyber-cyan/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header: Icon + Name */}
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded border border-cyber-cyan/20 bg-cyber-cyan/5 flex items-center justify-center">
                      {getCategoryIcon(skill.category)}
                    </div>
                    <span className="font-mono text-sm font-bold text-cyber-text uppercase tracking-wide">
                      {skill.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-cyber-cyan font-bold">{skill.level}%</span>
                </div>

                {/* Progress bar container */}
                <div className="w-full h-1.5 bg-black/40 rounded overflow-hidden mb-3 border border-cyber-cyan/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                    className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-blue"
                  />
                </div>
              </div>

              {/* Explanatory subtitle */}
              <div className="flex items-start gap-1.5 pt-2 border-t border-cyber-cyan/5">
                <Info className="w-3.5 h-3.5 text-cyber-slate/50 shrink-0 mt-0.5" />
                <span className="text-[11px] text-cyber-slate font-sans leading-relaxed">
                  {skill.info}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
