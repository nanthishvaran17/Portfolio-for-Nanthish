'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, ExternalLink, ShieldCheck } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

export default function CodingProfiles() {
  
  const leetcodeStats = {
    totalSolved: 154,
    easy: 72,
    easyTotal: 650,
    medium: 68,
    mediumTotal: 1200,
    hard: 14,
    hardTotal: 550,
    rank: 'Top 18%',
    acceptance: '58.4%'
  };

  const getPercent = (solved: number, total: number) => {
    return Math.round((solved / total) * 100);
  };

  return (
    <section id="coding-profiles" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_08: PROBLEM_SOLVING_LOGS
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            Coding Profiles & Analytics
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* Profiles Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left max-w-4xl mx-auto">
          
          {/* Left panel: LeetCode Stats */}
          <div className="md:col-span-7">
            <div className="cyber-panel p-6 rounded-xl border border-cyber-cyan/15 bg-cyber-panel-glow">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyber-text">
                  <Award className="w-4.5 h-4.5 text-cyber-cyan animate-pulse" />
                  <span>LEETCODE_METRICS_LOG</span>
                </div>
                <span className="text-[10px] font-mono text-cyber-slate">ID: nanthishvaran17</span>
              </div>

              {/* Total solved big display */}
              <div className="flex items-baseline gap-2 mb-6 border-b border-cyber-cyan/10 pb-4">
                <span className="text-4xl font-extrabold font-display text-cyber-text">
                  {leetcodeStats.totalSolved}
                </span>
                <span className="text-xs font-mono text-cyber-slate">PROBLEMS RESOLVED</span>
                
                <span className="ml-auto text-xs font-mono text-cyber-cyan font-bold bg-cyber-cyan/10 border border-cyber-cyan/20 px-2.5 py-0.5 rounded">
                  RANK: {leetcodeStats.rank}
                </span>
              </div>

              {/* Solved category meters */}
              <div className="space-y-4 font-mono text-xs">
                {/* Easy */}
                <div>
                  <div className="flex justify-between text-green-400 mb-1 font-bold">
                    <span>EASY_TASKS</span>
                    <span>{leetcodeStats.easy} / {leetcodeStats.easyTotal}</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded overflow-hidden border border-green-500/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${getPercent(leetcodeStats.easy, leetcodeStats.easyTotal)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-green-500"
                    />
                  </div>
                </div>

                {/* Medium */}
                <div>
                  <div className="flex justify-between text-yellow-500 mb-1 font-bold">
                    <span>MEDIUM_TASKS</span>
                    <span>{leetcodeStats.medium} / {leetcodeStats.mediumTotal}</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded overflow-hidden border border-yellow-500/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${getPercent(leetcodeStats.medium, leetcodeStats.mediumTotal)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-yellow-500"
                    />
                  </div>
                </div>

                {/* Hard */}
                <div>
                  <div className="flex justify-between text-red-500 mb-1 font-bold">
                    <span>HARD_TASKS</span>
                    <span>{leetcodeStats.hard} / {leetcodeStats.hardTotal}</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded overflow-hidden border border-red-500/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${getPercent(leetcodeStats.hard, leetcodeStats.hardTotal)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-red-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Profile Links */}
          <div className="md:col-span-5 flex flex-col justify-between gap-4">
            <h4 className="text-xs font-mono font-bold text-cyber-cyan uppercase tracking-wider">
              EXTERNAL_ENGINE_LINKS:
            </h4>

            {/* HackerRank Card */}
            <div className="p-5 rounded-xl border border-cyber-cyan/10 bg-black/30 flex flex-col justify-between h-[45%]">
              <div className="space-y-1">
                <div className="font-mono text-xs font-bold text-cyber-text">HackerRank Profile</div>
                <div className="text-[10px] text-cyber-slate font-sans">Verified skills in Java, Python, and SQL database management.</div>
              </div>
              <a
                href="https://www.hackerrank.com/profile/nanthishvaran17"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playKeyPress()}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyber-cyan hover:text-cyber-text transition-colors mt-4 self-start"
              >
                TEST_PORTAL_SOURCE
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Platform Trust Badge */}
            <div className="p-5 rounded-xl border border-cyber-violet/25 bg-cyber-violet/5 flex items-start gap-3 h-[48%]">
              <ShieldCheck className="w-6 h-6 text-cyber-violet shrink-0 mt-0.5 animate-pulse" />
              <div className="space-y-1 font-mono text-xs">
                <div className="font-bold text-cyber-text">AUDITED SKILLS</div>
                <p className="text-[10px] text-cyber-slate font-sans leading-relaxed">
                  Algorithmic metrics are updated periodically from live problem catalogs, ensuring data freshness and validity.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
