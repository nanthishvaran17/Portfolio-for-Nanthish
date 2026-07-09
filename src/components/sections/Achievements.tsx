'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { achievementsData } from '@/data/portfolioData';
import { Trophy, Calendar, Award, Star } from 'lucide-react';

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_06: ENGAGEMENTS_RECORDS
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            Achievements & Engagements
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-3xl mx-auto text-left">
          
          {/* Vertical axis line */}
          <div className="absolute left-4 sm:left-1/2 top-2 bottom-2 w-px bg-cyber-cyan/20 transform -translate-x-1/2" />

          <div className="space-y-12">
            {achievementsData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Node Dot */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-cyber-bg border border-cyber-cyan flex items-center justify-center text-cyber-cyan z-10 shadow-sm shadow-cyber-cyan/30">
                    {item.category === 'hackathon' ? (
                      <Trophy className="w-4 h-4 animate-pulse" />
                    ) : item.category === 'leadership' ? (
                      <Star className="w-4 h-4" />
                    ) : (
                      <Award className="w-4 h-4" />
                    )}
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div className="hidden sm:block w-1/2" />

                  {/* Content Column */}
                  <div className="pl-12 sm:pl-0 sm:w-1/2 sm:px-8">
                    <div className="cyber-panel p-5 rounded-xl border border-cyber-cyan/15 hover:border-cyber-cyan/35 transition-all duration-300 relative">
                      
                      {/* Category Label */}
                      <span className="inline-block text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-cyber-cyan/20 text-cyber-cyan uppercase tracking-wider mb-2">
                        {item.category}
                      </span>

                      {/* Header info */}
                      <h4 className="text-base font-bold font-display text-cyber-text">
                        {item.title}
                      </h4>
                      <p className="text-xs font-mono text-cyber-cyan mt-1">
                        {item.event}
                      </p>

                      <p className="text-xs text-cyber-slate font-sans mt-3 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Timeline Date tag */}
                      <div className="flex items-center gap-1 mt-4 pt-3 border-t border-cyber-cyan/5 text-[10px] font-mono text-cyber-slate">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
