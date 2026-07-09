'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, Cpu, Code2, Database, KeyRound, Server } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

export default function CareerAdvisoryCaseStudy() {
  return (
    <div className="min-h-screen bg-[#080B14] text-cyber-text font-sans selection:bg-cyber-cyan/35 select-none relative z-10 py-16 px-4 sm:px-6 lg:px-8">
      
      {/* Background ambient radial glows */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-cyber-cyan/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-90 bg-gradient-radial from-cyber-violet/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10 text-left">
        
        {/* Back Link Nav */}
        <Link
          href="/"
          onClick={() => playKeyPress()}
          className="inline-flex items-center gap-2 text-xs font-mono text-cyber-cyan hover:text-cyber-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          BACK_TO_HOME
        </Link>

        {/* Master Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 w-fit">
            <Shield className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
            <span className="text-[10px] font-mono text-cyber-cyan uppercase tracking-widest font-semibold">
              CASE_STUDY_AUDIT // SECTOR_01
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            AI-Based One-Stop Career & Education Advisory System
          </h1>
          <p className="text-sm sm:text-base text-cyber-slate font-mono uppercase tracking-wider">
            Lead Developer · Dec 2025 - Mar 2026 · Vercel Deployment Configured
          </p>
        </div>

        {/* Section 1: Overview Summary */}
        <div className="cyber-panel p-6 rounded-xl border border-cyber-cyan/15 bg-cyber-panel-glow space-y-4">
          <h3 className="text-sm font-mono font-bold text-cyber-cyan uppercase tracking-wider">
            1. PROJECT_OVERVIEW
          </h3>
          <p className="text-xs sm:text-sm text-cyber-slate leading-relaxed">
            The AI Career Advisory system guides college and high school students through the complex landscapes of career choices, academic roadmaps, and missing skill metrics. Traditional counseling is slow and subjective; this platform automates and scales guidance by combining generative AI LLMs with secure database tracking, creating actionable weekly roadmaps.
          </p>
        </div>

        {/* Section 2: Interactive Architecture SVG Flow Chart */}
        <div className="space-y-4">
          <h3 className="text-sm font-mono font-bold text-cyber-cyan uppercase tracking-wider">
            2. LOGICAL_SYSTEM_ARCHITECTURE
          </h3>
          
          <div className="cyber-panel p-6 rounded-xl border border-cyber-cyan/10 bg-black/40 flex justify-center">
            {/* SVG Visual Flow diagram */}
            <svg viewBox="0 0 800 240" className="w-full max-w-2xl font-mono text-[9px] fill-cyber-slate">
              {/* Lines */}
              <path d="M 120 120 L 220 120" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
              <path d="M 340 120 L 440 120" stroke="#22d3ee" strokeWidth="1.5" />
              <path d="M 560 120 L 660 120" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 4" />
              
              {/* User Block */}
              <rect x="10" y="80" width="110" height="80" rx="6" fill="#0D1220" stroke="#22d3ee" strokeWidth="1" />
              <text x="65" y="110" textAnchor="middle" fill="#E7ECF3" fontWeight="bold">USER CLIENT</text>
              <text x="65" y="125" textAnchor="middle" fill="#8A94A6">Next.js UI</text>
              <text x="65" y="140" textAnchor="middle" fill="#22d3ee">HTTP-Only JWT</text>

              {/* API Gateway Block */}
              <rect x="220" y="80" width="120" height="80" rx="6" fill="#0D1220" stroke="#22d3ee" strokeWidth="1.5" />
              <text x="280" y="110" textAnchor="middle" fill="#E7ECF3" fontWeight="bold">API GATEWAY</text>
              <text x="280" y="125" textAnchor="middle" fill="#8A94A6">Express Middleware</text>
              <text x="280" y="140" textAnchor="middle" fill="#3B82F6">Rate Limiters</text>

              {/* AI Inference Layer Block */}
              <rect x="440" y="40" width="120" height="70" rx="6" fill="#0D1220" stroke="#8b5cf6" strokeWidth="1" />
              <text x="500" y="70" textAnchor="middle" fill="#E7ECF3" fontWeight="bold">AI INFERENCE</text>
              <text x="500" y="85" textAnchor="middle" fill="#8a94a6">Google Gemini API</text>

              {/* Data Layer Block */}
              <rect x="440" y="130" width="120" height="70" rx="6" fill="#0D1220" stroke="#3b82f6" strokeWidth="1" />
              <text x="500" y="160" textAnchor="middle" fill="#E7ECF3" fontWeight="bold">DATA LAYER</text>
              <text x="500" y="175" textAnchor="middle" fill="#8a94a6">MongoDB Encrypted</text>

              {/* Output Generation Block */}
              <rect x="660" y="80" width="130" height="80" rx="6" fill="#0D1220" stroke="#22d3ee" strokeWidth="1" />
              <text x="725" y="110" textAnchor="middle" fill="#E7ECF3" fontWeight="bold">OUTPUT TARGET</text>
              <text x="725" y="125" textAnchor="middle" fill="#8a94a6">Study Roadmaps</text>
              <text x="725" y="140" textAnchor="middle" fill="#3b82f6">GAP Metrics Graph</text>
            </svg>
          </div>
        </div>

        {/* Section 3: Feature breakdown */}
        <div className="space-y-4">
          <h3 className="text-sm font-mono font-bold text-cyber-cyan uppercase tracking-wider">
            3. CORE_FEATURES_LIST
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Feat 1 */}
            <div className="p-4 rounded-lg border border-cyber-cyan/10 bg-cyber-panel/50 space-y-1">
              <h5 className="font-mono text-xs font-bold text-cyber-text uppercase tracking-wide flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-cyber-cyan shrink-0" />
                AI Career Profiling
              </h5>
              <p className="text-xs text-cyber-slate font-sans leading-relaxed">
                Applies recursive prompt instruction sequences to assess student interest questions and output matching, high-salary tech domains.
              </p>
            </div>

            {/* Feat 2 */}
            <div className="p-4 rounded-lg border border-cyber-cyan/10 bg-cyber-panel/50 space-y-1">
              <h5 className="font-mono text-xs font-bold text-cyber-text uppercase tracking-wide flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-cyber-cyan shrink-0" />
                Resume GAP Analyzer
              </h5>
              <p className="text-xs text-cyber-slate font-sans leading-relaxed">
                Scans uploaded resumes for matching keywords, comparing tech tags against desired profiles to generate a missing-skill metrics report.
              </p>
            </div>

            {/* Feat 3 */}
            <div className="p-4 rounded-lg border border-cyber-cyan/10 bg-cyber-panel/50 space-y-1">
              <h5 className="font-mono text-xs font-bold text-cyber-text uppercase tracking-wide flex items-center gap-1.5">
                <Database className="w-4 h-4 text-cyber-cyan shrink-0" />
                Roadmap Generator
              </h5>
              <p className="text-xs text-cyber-slate font-sans leading-relaxed">
                Auto-generates weekly study roadmap guidelines, including clickable resource links to courses, documentation, and videos.
              </p>
            </div>

            {/* Feat 4 */}
            <div className="p-4 rounded-lg border border-cyber-cyan/10 bg-cyber-panel/50 space-y-1">
              <h5 className="font-mono text-xs font-bold text-cyber-text uppercase tracking-wide flex items-center gap-1.5">
                <Server className="w-4 h-4 text-cyber-cyan shrink-0" />
                Student & Admin Dashboard
              </h5>
              <p className="text-xs text-cyber-slate font-sans leading-relaxed">
                Includes interactive analytics dashboards containing graphs on academic growth progress, CGPA averages, and job matching ratios.
              </p>
            </div>

          </div>
        </div>

        {/* Section 4: Security Posture Audit */}
        <div className="space-y-4">
          <h3 className="text-sm font-mono font-bold text-cyber-cyan uppercase tracking-wider">
            4. SECURITY_POSTURE_AUDIT
          </h3>

          <div className="cyber-panel p-6 rounded-xl border border-red-500/20 bg-[#0D1220]/40 space-y-4">
            <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-bold">
              <KeyRound className="w-5 h-5 animate-pulse" />
              <span>DEFENSIVE INTERCEPTORS INSTALLED</span>
            </div>

            <p className="text-xs text-cyber-slate font-sans leading-relaxed">
              To guarantee credentials safety, the system implements a strict zero-trust communication channel. All student data files are sanitized to deny XSS (Cross Site Scripting) scripts from breaking database models.
            </p>

            {/* Security code configs demo */}
            <div className="space-y-2">
              <div className="text-[10px] text-cyber-cyan font-mono">// Security configuration snippet example:</div>
              <pre className="p-4 rounded bg-black/80 font-mono text-[10px] text-green-400 overflow-x-auto border border-cyber-cyan/10 leading-relaxed">
{`// Express API rate limiter middleware configurations
const rateLimit = require('express-rate-limit');

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 cycles
  max: 60, // limits each IP vector to 60 calls per window
  message: '[SECURITY_ERROR] Too many request payloads from this IP source.'
});`}
              </pre>
            </div>
          </div>
        </div>

        {/* Section 5: Future scope */}
        <div className="p-6 rounded-xl border border-cyber-cyan/10 bg-black/20 text-xs font-mono space-y-3">
          <h4 className="font-bold text-cyber-cyan uppercase tracking-wider">5. FUTURE_DEVELOPMENT_SCOPE</h4>
          <ul className="list-disc pl-5 space-y-2 text-cyber-slate font-sans">
            <li>Machine Learning predictive models mapping regional career demand trends based on jobs listing crawls.</li>
            <li>Direct integration with university SSO (Single Sign-On) authentication models.</li>
            <li>Push notifications for matching scholarship application timelines.</li>
          </ul>
        </div>

        {/* Footer Back Link */}
        <div className="pt-6 border-t border-cyber-cyan/10 text-center">
          <Link
            href="/"
            onClick={() => playKeyPress()}
            className="inline-flex items-center gap-2 text-xs font-mono text-cyber-cyan hover:text-cyber-text transition-colors"
          >
            <ArrowLeft className="w-4 h-4 animate-bounce" />
            RETURN TO COMMAND CENTER
          </Link>
        </div>

      </div>
    </div>
  );
}
