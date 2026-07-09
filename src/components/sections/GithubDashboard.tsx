'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, BookOpen, Activity } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

interface Repo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
}

export default function GithubDashboard() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  // Static mock repository list (acting as a clean fallback)
  const mockRepos: Repo[] = [
    {
      name: 'Career-Advisor',
      description: 'AI-based advisory portal with scholarship finding and custom study roadmap generator.',
      stars: 12,
      forks: 4,
      language: 'TypeScript',
      url: 'https://github.com/nanthishvaran17/Career-Advisor'
    },
    {
      name: 'CyberShield-IDS',
      description: 'Lightweight intrusion detection module evaluating anomalies with Python Scapy.',
      stars: 8,
      forks: 2,
      language: 'Python',
      url: 'https://github.com/nanthishvaran17/CyberShield-IDS'
    },
    {
      name: 'SecureVault',
      description: 'Desktop credential safe deriving keys locally using AES-256-GCM algorithms.',
      stars: 6,
      forks: 1,
      language: 'JavaScript',
      url: 'https://github.com/nanthishvaran17/SecureVault'
    }
  ];

  useEffect(() => {
    // Attempt dynamic fetch from Github API (optional, falls back if offline or rate-limited)
    const fetchRepos = async () => {
      try {
        const res = await fetch('https://api.github.com/users/nanthishvaran17/repos?sort=updated&per_page=3');
        if (res.ok) {
          const data = await res.json();
          const mapped = data.map((r: any) => ({
            name: r.name,
            description: r.description || 'No description provided.',
            stars: r.stargazers_count,
            forks: r.forks_count,
            language: r.language || 'Code',
            url: r.html_url
          }));
          setRepos(mapped);
        } else {
          setRepos(mockRepos);
        }
      } catch (err) {
        setRepos(mockRepos);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  // Generate a mock contribution matrix layout (53 weeks * 7 days)
  const generateContributionMatrix = () => {
    const cols = 40; // Reduced for screen space fit
    const grid = [];
    for (let c = 0; c < cols; c++) {
      const col = [];
      for (let r = 0; r < 7; r++) {
        // Random opacity representing activity frequency
        const val = Math.random();
        let bgClass = 'bg-[#0D1220]'; // No commit
        if (val > 0.9) bgClass = 'bg-cyber-cyan'; // High activity
        else if (val > 0.7) bgClass = 'bg-cyber-cyan/60';
        else if (val > 0.45) bgClass = 'bg-cyber-cyan/30';
        else if (val > 0.3) bgClass = 'bg-cyber-cyan/15';
        
        col.push(bgClass);
      }
      grid.push(col);
    }
    return grid;
  };

  const activityGrid = generateContributionMatrix();

  return (
    <section id="github" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_07: GIT_VERSION_CONTROL
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            GitHub Analytics Dashboard
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* Column Grid: Contribution Matrix vs Repos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          {/* Left Column: Contribution Grid Panel */}
          <div className="lg:col-span-7 space-y-6">
            <div className="cyber-panel p-5 rounded-xl border border-cyber-cyan/15 bg-cyber-panel-glow">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyber-cyan animate-pulse" />
                  <span className="font-mono text-xs font-bold text-cyber-text uppercase tracking-wider">
                    CONTRIBUTION_ACTIVITY_LOG
                  </span>
                </div>
                <span className="text-[10px] font-mono text-cyber-slate">USER: nanthishvaran17</span>
              </div>

              {/* Grid representation */}
              <div className="overflow-x-auto pb-2 scrollbar-thin">
                <div className="flex gap-1 min-w-[500px]">
                  {activityGrid.map((col, colIdx) => (
                    <div key={colIdx} className="flex flex-col gap-1">
                      {col.map((cell, cellIdx) => (
                        <div
                          key={cellIdx}
                          className={`w-[10px] h-[10px] rounded-[1px] border border-black/20 ${cell} transition-colors duration-300 hover:scale-125 hover:border-cyber-cyan`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Grid legend indicators */}
              <div className="flex justify-end items-center gap-1.5 font-mono text-[9px] text-cyber-slate mt-4">
                <span>Less</span>
                <div className="w-[10px] h-[10px] rounded-[1px] bg-[#0D1220]" />
                <div className="w-[10px] h-[10px] rounded-[1px] bg-cyber-cyan/15" />
                <div className="w-[10px] h-[10px] rounded-[1px] bg-cyber-cyan/30" />
                <div className="w-[10px] h-[10px] rounded-[1px] bg-cyber-cyan/60" />
                <div className="w-[10px] h-[10px] rounded-[1px] bg-cyber-cyan" />
                <span>More</span>
              </div>
            </div>

            {/* Profile Info block */}
            <div className="p-4 rounded-xl border border-cyber-cyan/10 bg-black/30 font-mono text-xs flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-cyber-text font-bold">Nanthish S (nanthishvaran17)</div>
                <div className="text-[10px] text-cyber-slate">Member since 2023 · Security scripting repository focal point</div>
              </div>
              <a
                href="https://github.com/nanthishvaran17"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playKeyPress()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-[10px] text-cyber-cyan hover:bg-cyber-cyan/20 transition-all font-bold"
              >
                <Github className="w-4 h-4" />
                OPEN_PROFILE
              </a>
            </div>
          </div>

          {/* Right Column: Repositories List */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-mono font-bold text-cyber-cyan uppercase tracking-wider mb-2">
              PUBLIC_REPOSITORY_NODES:
            </h4>

            {repos.map((repo, idx) => (
              <motion.a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playKeyPress()}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="cyber-panel p-4 rounded-lg border border-cyber-cyan/10 hover:border-cyber-cyan/30 hover:bg-cyber-cyan/5 transition-all duration-200 block"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-mono text-xs font-bold text-cyber-text hover:text-cyber-cyan transition-colors flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyber-cyan" />
                    {repo.name}
                  </span>
                  <span className="text-[9px] font-mono text-cyber-cyan/60 bg-cyber-cyan/5 border border-cyber-cyan/10 px-1.5 py-0.5 rounded">
                    {repo.language}
                  </span>
                </div>

                <p className="text-[11px] text-cyber-slate font-sans leading-relaxed line-clamp-2">
                  {repo.description}
                </p>

                {/* Stars and Forks count footer */}
                <div className="flex gap-4 font-mono text-[10px] text-cyber-slate pt-3 border-t border-cyber-cyan/5 mt-3">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-yellow-500" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-cyber-cyan" />
                    {repo.forks}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
