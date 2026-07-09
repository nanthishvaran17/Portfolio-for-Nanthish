'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '@/data/portfolioData';
import { GraduationCap, MapPin, Award, CheckCircle } from 'lucide-react';

export default function Education() {
  const edu = educationData[0];

  return (
    <section id="education" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_04: ACADEMIC_LOG
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            Education Timeline
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* Education Details Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          
          {/* Left Side: Institution Info */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="cyber-panel p-6 rounded-xl border border-cyber-cyan/15 bg-cyber-panel-glow">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl border border-cyber-cyan/30 bg-cyber-cyan/5 flex items-center justify-center text-cyber-cyan shrink-0">
                  <GraduationCap className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold font-display text-cyber-text">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-cyber-cyan font-mono font-bold mt-1">
                    {edu.institution}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 text-xs text-cyber-slate font-mono mt-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-cyber-cyan" />
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </div>

              {/* Core Coursework List */}
              <div className="mt-6 pt-6 border-t border-cyber-cyan/10">
                <h5 className="text-xs font-mono font-bold text-cyber-cyan uppercase tracking-wider mb-4">
                  CORE_SYLLABUS_MODULES:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-cyber-slate">
                  {edu.coursework.map((course, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-cyber-cyan/40 shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Semester Logs */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="lg:col-span-5 space-y-4"
          >
            <h4 className="text-xs font-mono font-bold text-cyber-cyan uppercase tracking-wider mb-2">
              SEMESTER_HISTORY_METRICS:
            </h4>
            
            <div className="space-y-3 font-mono text-xs">
              {edu.semesters.map((sem, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-lg border border-cyber-cyan/10 bg-black/30 hover:border-cyber-cyan/30 hover:bg-cyber-cyan/5 transition-all duration-200 flex justify-between items-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-cyber-cyan font-bold">#0{idx + 1}</span>
                    <span className="text-cyber-text uppercase tracking-wider">{sem.sem}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyber-slate">GPA:</span>
                    <span className="text-cyber-cyan font-bold text-sm bg-cyber-cyan/10 border border-cyber-cyan/20 px-2 py-0.5 rounded">
                      {sem.gpa}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-cyber-violet/5 border border-cyber-violet/20 font-mono text-[10px] text-cyber-slate leading-relaxed">
              [SYSTEM_INFO] All semester transcripts verified against Nandha Engineering College Controller of Examinations database records.
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
