'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { projectsData, Project } from '@/data/portfolioData';
import { Shield, Github, ArrowUpRight, Cpu } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

export default function Projects() {
  const featuredProject = projectsData.find(p => p.status === 'Featured');
  const normalProjects = projectsData.filter(p => p.status !== 'Featured');

  return (
    <section id="projects" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_03: SECURITY_ARTIFACTS
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            Secure Engineering Projects
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* 1. Featured Project Banner */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="cyber-panel p-6 md:p-8 rounded-2xl border border-cyber-cyan/20 bg-cyber-panel-glow relative overflow-hidden mb-12 text-left"
          >
            {/* Ambient subtle glow background */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-radial from-cyber-cyan/5 to-transparent -mr-20 -mt-20 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Cover text info */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-[10px] font-mono text-cyber-cyan uppercase tracking-wider font-bold">
                  <Cpu className="w-3.5 h-3.5 animate-pulse" />
                  FEATURED ARTIFACT
                </div>
                
                <h4 className="text-2xl font-bold font-display text-cyber-text">
                  {featuredProject.title}
                </h4>
                
                <p className="text-sm text-cyber-slate font-sans leading-relaxed">
                  {featuredProject.description}
                </p>

                {/* Feature Bullet checklist */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-cyber-slate">
                  {featuredProject.features.slice(0, 4).map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="text-cyber-cyan font-bold">✓</span>
                      <span>{feat.split(':')[0]}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {featuredProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded border border-cyber-cyan/10 bg-cyber-cyan/5 text-[9px] font-mono text-cyber-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons Panel */}
              <div className="lg:col-span-5 flex flex-col gap-3 justify-center items-stretch sm:items-start lg:items-end">
                {/* View Case Study Page */}
                <Link
                  href={`/projects/${featuredProject.slug}`}
                  onClick={() => playKeyPress()}
                  className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-6 py-3 rounded-lg border border-cyber-cyan bg-cyber-cyan/10 hover:bg-cyber-cyan/20 text-cyber-cyan text-xs font-mono font-bold hover:scale-105 transition-all text-center"
                >
                  VIEW CASE STUDY
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                {/* GitHub link */}
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playKeyPress()}
                  className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-6 py-3 rounded-lg border border-cyber-slate/30 bg-black/40 text-cyber-slate hover:text-cyber-text hover:border-cyber-cyan hover:scale-105 transition-all text-xs font-mono text-center"
                >
                  <Github className="w-4.5 h-4.5" />
                  REPOS_SOURCE
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* 2. Standard Grid Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {normalProjects.map((p, idx) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="cyber-panel p-5 rounded-xl border border-cyber-cyan/10 hover:border-cyber-cyan/35 hover:shadow-md hover:shadow-cyber-cyan/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyber-blue/10 border border-cyber-blue/20 text-[9px] font-mono text-cyber-blue uppercase tracking-wider font-bold">
                    <Shield className="w-3 h-3" />
                    SECURITY_TOOL
                  </div>
                  <span className="text-[10px] font-mono text-cyber-slate/60">{p.timeline.split(' - ')[1] || p.timeline}</span>
                </div>

                <h4 className="text-lg font-bold font-display text-cyber-text">
                  {p.title}
                </h4>

                <p className="text-xs text-cyber-slate font-sans leading-relaxed">
                  {p.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {p.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 rounded border border-cyber-slate/20 bg-black/20 text-[8px] font-mono text-cyber-slate"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Source Link */}
              <div className="pt-4 border-t border-cyber-cyan/5 mt-4 flex justify-between items-center">
                <span className="text-[10px] font-mono text-cyber-slate">ROLE: {p.role.split(' ')[0]}</span>
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playKeyPress()}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-cyber-cyan hover:text-cyber-text transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  REPOS_LINK
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
