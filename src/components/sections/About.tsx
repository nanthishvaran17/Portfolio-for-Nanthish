'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Eye, Database, Heart, Calendar } from 'lucide-react';

export default function About() {
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const values = [
    {
      icon: <Shield className="w-5 h-5 text-cyber-cyan" />,
      title: 'Defensive Security First',
      desc: 'Coding with security benchmarks in mind. Implementing input validations, secure session cookies, and rate-limiting.'
    },
    {
      icon: <Eye className="w-5 h-5 text-cyber-cyan" />,
      title: 'Analytical Audit',
      desc: 'Scanning applications for security bugs, reading traffic flows, and validating packages against CVE reports.'
    },
    {
      icon: <Database className="w-5 h-5 text-cyber-cyan" />,
      title: 'Full Stack Integration',
      desc: 'Connecting AI models (like Gemini) with responsive Next.js apps, backed by encrypted database systems.'
    }
  ];

  return (
    <section id="about" className="py-20 relative z-10 select-none border-t border-cyber-cyan/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyber-cyan uppercase mb-2">
            // SUBSECTION_01: IDENTITY_INFO
          </h2>
          <h3 className="text-3xl font-extrabold font-display text-cyber-text tracking-wide">
            Professional Profile
          </h3>
          <div className="h-0.5 w-16 bg-cyber-cyan mx-auto mt-4" />
        </div>

        {/* Column layout: Bio vs Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left bio column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h4 className="text-lg font-mono text-cyber-cyan font-bold tracking-wider">
              WHO_AM_I?
            </h4>
            <p className="text-sm md:text-base text-cyber-slate leading-relaxed">
              I am a III-year Computer Science Engineering student specializing in Cyber Security at Nandha Engineering College. My mission is to build robust, secure software solutions integrating state-of-the-art Web and Artificial Intelligence frameworks.
            </p>
            <p className="text-sm md:text-base text-cyber-slate leading-relaxed">
              I enjoy bridging the gap between web applications and low-level security auditing, building projects that utilize prompt engineering roadmaps and real-time monitoring algorithms, always keeping security posture and compliance in mind.
            </p>
            
            {/* Journey Stats */}
            <div className="p-4 rounded-xl border border-cyber-cyan/15 bg-black/30 font-mono text-xs space-y-2.5">
              <div className="flex justify-between border-b border-cyber-cyan/10 pb-1.5">
                <span className="text-cyber-slate uppercase">Institution</span>
                <span className="text-cyber-text font-bold">Nandha Engineering College</span>
              </div>
              <div className="flex justify-between border-b border-cyber-cyan/10 pb-1.5">
                <span className="text-cyber-slate uppercase">Department</span>
                <span className="text-cyber-text font-bold">CSE (Cyber Security)</span>
              </div>
              <div className="flex justify-between border-b border-cyber-cyan/10 pb-1.5">
                <span className="text-cyber-slate uppercase">Location</span>
                <span className="text-cyber-text">Tamil Nadu, India</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyber-slate uppercase">Career Focus</span>
                <span className="text-cyber-cyan font-bold">Cyber Security / AI Systems</span>
              </div>
            </div>
          </div>

          {/* Right values column */}
          <div className="lg:col-span-6 space-y-6">
            <h4 className="text-lg font-mono text-cyber-cyan font-bold tracking-wider text-left">
              CORE_Pillars:
            </h4>
            <div className="space-y-4">
              {values.map((v, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  className="cyber-panel p-5 rounded-xl border border-cyber-cyan/10 flex gap-4 text-left hover:border-cyber-cyan/35 hover:shadow-lg hover:shadow-cyber-cyan/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg border border-cyber-cyan/20 bg-cyber-cyan/5 flex items-center justify-center shrink-0">
                    {v.icon}
                  </div>
                  <div>
                    <h5 className="font-mono text-sm font-bold text-cyber-text uppercase tracking-wider mb-1">
                      {v.title}
                    </h5>
                    <p className="text-xs text-cyber-slate leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
