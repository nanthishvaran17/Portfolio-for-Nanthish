'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogsData } from '@/data/portfolioData';
import { ArrowLeft, Calendar, User, Tag, ShieldCheck } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

interface PageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostDetail({ params }: PageProps) {
  const post = blogsData.find(b => b.slug === params.slug);

  if (!post) {
    notFound();
  }

  // A simple markdown parsing renderer helper for visual beauty
  const renderMarkdown = (markdown: string) => {
    const lines = markdown.split('\n');
    let inCodeBlock = false;
    let codeContent: string[] = [];
    let codeLanguage = '';

    return lines.map((line, idx) => {
      // 1. Code Blocks
      if (line.trim().startsWith('```')) {
        if (inCodeBlock) {
          inCodeBlock = false;
          const content = codeContent.join('\n');
          codeContent = [];
          return (
            <pre key={idx} className="p-4 rounded-lg bg-black/80 font-mono text-[11px] text-green-400 border border-cyber-cyan/15 overflow-x-auto my-4 leading-relaxed">
              <code>{content}</code>
            </pre>
          );
        } else {
          inCodeBlock = true;
          codeLanguage = line.replace('```', '').trim();
          return null;
        }
      }

      if (inCodeBlock) {
        codeContent.push(line);
        return null;
      }

      const trimmed = line.trim();

      // 2. Headings
      if (trimmed.startsWith('# ')) {
        return (
          <h1 key={idx} className="text-2xl sm:text-3xl font-extrabold font-display text-cyber-text pt-6 pb-2">
            {trimmed.replace('# ', '')}
          </h1>
        );
      }
      if (trimmed.startsWith('## ')) {
        return (
          <h2 key={idx} className="text-lg sm:text-xl font-bold font-display text-cyber-cyan pt-5 pb-1.5">
            {trimmed.replace('## ', '')}
          </h2>
        );
      }
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-base font-bold font-display text-cyber-text pt-4 pb-1">
            {trimmed.replace('### ', '')}
          </h3>
        );
      }

      // 3. Blockquotes
      if (trimmed.startsWith('> ')) {
        return (
          <blockquote key={idx} className="border-l-4 border-cyber-violet bg-cyber-violet/5 px-4 py-3 my-4 rounded-r text-xs text-cyber-slate font-mono leading-relaxed">
            {trimmed.replace('> ', '')}
          </blockquote>
        );
      }

      // 4. Bullet lists
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        return (
          <li key={idx} className="ml-6 list-disc text-xs sm:text-sm text-cyber-slate py-0.5 leading-relaxed">
            {trimmed.substring(2)}
          </li>
        );
      }

      // 5. Empty space
      if (!trimmed) {
        return <div key={idx} className="h-3" />;
      }

      // 6. Default paragraph
      return (
        <p key={idx} className="text-xs sm:text-sm text-cyber-slate leading-relaxed font-sans my-2.5">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-cyber-text font-sans selection:bg-cyber-cyan/35 select-none relative z-10 py-16 px-4 sm:px-6 lg:px-8">
      
      {/* Background ambient radial glows */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-cyber-cyan/5 to-transparent pointer-events-none" />

      <div className="max-w-3xl mx-auto space-y-8 relative z-10 text-left">
        
        {/* Back Link Nav */}
        <Link
          href="/blog"
          onClick={() => playKeyPress()}
          className="inline-flex items-center gap-2 text-xs font-mono text-cyber-cyan hover:text-cyber-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          BACK_TO_PUBLICATIONS
        </Link>

        {/* Article Meta Header */}
        <div className="space-y-4 border-b border-cyber-cyan/15 pb-6">
          <div className="flex flex-wrap gap-3 items-center text-[10px] font-mono">
            <span className="flex items-center gap-1 text-cyber-slate">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span className="text-cyber-cyan/30">•</span>
            <span className="flex items-center gap-1 text-cyber-slate">
              <User className="w-3.5 h-3.5" />
              Nanthish S
            </span>
            <span className="text-cyber-cyan/30">•</span>
            <span className="text-cyber-cyan font-bold uppercase tracking-wider">{post.category}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold font-display leading-tight text-cyber-text">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-2 pt-2">
            {post.tags.map(t => (
              <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-cyber-cyan/20 bg-cyber-cyan/5 text-[9px] font-mono text-cyber-cyan">
                <Tag className="w-2.5 h-2.5" />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Article Parsed Body */}
        <div className="cyber-panel p-6 sm:p-8 rounded-xl border border-cyber-cyan/15 bg-cyber-panel-glow">
          <div className="space-y-1">
            {renderMarkdown(post.content)}
          </div>
        </div>

        {/* Security verification notice */}
        <div className="p-4 rounded-xl border border-green-500/20 bg-green-500/5 font-mono text-[10px] text-cyber-slate flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-green-400">PUBLICATION INTEGRITY VERIFIED</div>
            <p className="font-sans leading-relaxed">
              This log file is signed with cryptographic keys hash matrices, safeguarding public instructions from route manipulation.
            </p>
          </div>
        </div>

        {/* Footer Back Link */}
        <div className="pt-6 text-center">
          <Link
            href="/blog"
            onClick={() => playKeyPress()}
            className="inline-flex items-center gap-2 text-xs font-mono text-cyber-cyan hover:text-cyber-text transition-colors"
          >
            <ArrowLeft className="w-4 h-4 animate-bounce" />
            RETURN TO PUBLICATIONS FEED
          </Link>
        </div>

      </div>
    </div>
  );
}
