'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { collectionHash } from "@/data/collection";
import { blogsData,readingTime } from '@/data/portfolioData';
import { ArrowLeft, Calendar, User, Tag, ShieldCheck } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

interface PageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostDetail({ params }: PageProps) {
  const [large,resize]=React.useState(false);
  const post = blogsData.find(b => b.slug === params.slug);

  if (!post) {
    notFound();
  }

  const nextPost = blogsData[(blogsData.indexOf(post)+1)%blogsData.length];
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
            <pre tabIndex={0} role="region" aria-label={"Code example "+(idx+1)} key={idx} className="p-4 rounded-lg bg-cyber-bg font-mono text-sm text-cyber-text border border-cyber-cyan/15 overflow-x-auto my-4 leading-relaxed">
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
      if (trimmed.startsWith('# ')) return null;
      if (trimmed.startsWith('## ')) {
        return (
          <h2 id={"section-"+idx} key={idx} className="text-lg sm:text-xl font-bold font-display text-cyber-cyan pt-5 pb-1.5">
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
          <li key={idx} className="ml-6 list-disc text-base sm:text-lg text-cyber-slate py-0.5 leading-relaxed">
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
        <p key={idx} className="text-base sm:text-lg text-cyber-slate leading-relaxed font-sans my-2.5">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <main className="writingPage min-h-screen bg-cyber-bg text-cyber-text font-sans selection:bg-cyber-cyan/35 relative z-10 py-16 px-4 sm:px-6 lg:px-8">
      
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
          Back to writing
        </Link>

        {/* Article Meta Header */}
        <div className="space-y-4 border-b border-cyber-cyan/15 pb-6">
          <div className="flex flex-wrap gap-3 items-center text-sm font-mono">
            <span className="flex items-center gap-1 text-cyber-slate">
              <Calendar className="w-3.5 h-3.5" />
              {post.date} · {readingTime(post.content)} min read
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
              <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-cyber-cyan/20 bg-cyber-cyan/5 text-xs font-mono text-cyber-cyan">
                <Tag className="w-2.5 h-2.5" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="readingMenu">
          <div><strong>In this article</strong>
          <button aria-pressed={large} onClick={()=>resize(!large)}>Larger text</button></div>
          {post.content.split("\n").map((line,i)=>line.startsWith("## ")?<a href={"#section-"+i} key={i}>{line.slice(3)}</a>:null)}
        </div>
        <div className="cyber-panel p-6 sm:p-8 rounded-xl border border-cyber-cyan/15 bg-cyber-panel-glow">
          <div className={large?"space-y-1 readingLarge":"space-y-1"}>
            {renderMarkdown(post.content)}
          </div>
        </div>

        {["contest-attendance","tamil-ledger"].includes(post.slug)&&<a className="buildTag" href={post.slug==="contest-attendance"?"/projects/contest-tracker":"/projects/mestri-ledger"}>Explore the project →</a>}<div className="nextReading"><Link href={"/blog/"+nextPost.slug}><small>Next article →</small>{nextPost.title}</Link><a href={"/projects"+collectionHash(post.title)}>View in collection ↗</a></div>
        {/* Footer Back Link */}
        <div className="pt-6 text-center">
          <Link
            href="/blog"
            onClick={() => playKeyPress()}
            className="inline-flex items-center gap-2 text-xs font-mono text-cyber-cyan hover:text-cyber-text transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to writing
          </Link>
        </div>

      </div>
    </main>
  );
}
