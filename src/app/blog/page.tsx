'use client';

import React, { useState } from 'react';

import Link from 'next/link';
import { blogsData,readingTime } from '@/data/portfolioData';
import { ArrowLeft, Search, Calendar, ChevronRight, BookOpen } from 'lucide-react';
import { playKeyPress } from '@/utils/audio';

export default function BlogList() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'cybersecurity' | 'ai' | 'fullstack'>('all');

  const categories = [
    { label: 'ALL POSTS', value: 'all' },
    { label: 'CYBER SECURITY', value: 'cybersecurity' },
    { label: 'AI', value: 'ai' },

  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    playKeyPress();
  };

  const handleFilterClick = (val: any) => {
    setActiveFilter(val);
    playKeyPress();
  };

  const filteredPosts = blogsData.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.summary.toLowerCase().includes(search.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = activeFilter === 'all' || post.category === activeFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="writingPage min-h-screen bg-cyber-bg text-cyber-text font-sans selection:bg-cyber-cyan/35 relative z-10 py-16 px-4 sm:px-6 lg:px-8">

      {/* Background ambient radial glows */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-cyber-cyan/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10 text-left">

        {/* Back Link Nav */}
        <Link
          href="/"
          onClick={() => playKeyPress()}
          className="inline-flex items-center gap-2 text-xs font-mono text-cyber-cyan hover:text-cyber-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back home
        </Link>

        {/* Master Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 w-fit">
            <BookOpen className="w-3.5 h-3.5 text-cyber-cyan " />
            <span className="text-sm font-mono text-cyber-cyan uppercase tracking-widest font-semibold">
              Writing
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            Engineering notes
          </h1><a className="buildTag" href="/feed.xml">RSS feed ↗</a>
          <p className="text-sm text-cyber-slate font-sans max-w-xl">
            What I learned building student tools and a Tamil wage ledger, alongside notes from my cybersecurity coursework.
          </p>
        </div>

        {/* Search and Filters Toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">

          {/* Search bar */}
          <div className="md:col-span-6 flex items-center gap-3 px-4 border border-cyber-cyan/15 rounded-lg bg-cyber-panel">
            <Search className="w-4 h-4 text-cyber-cyan shrink-0" />
            <input
              type="search"
              aria-label="Search articles" placeholder="Search articles or tags"
              value={search}
              onChange={handleSearchChange}
              className="w-full h-11 bg-transparent text-base text-cyber-text outline-none border-none p-0 focus:ring-0 placeholder-cyber-slate font-mono"
            />
          </div>

          {/* Filter options */}
          <div className="md:col-span-6 flex flex-wrap gap-2 justify-start md:justify-end font-mono text-sm">
            {categories.map(c => (
              <button
                key={c.value}
                aria-pressed={activeFilter===c.value}
                onClick={() => handleFilterClick(c.value)}
                className={`px-3 py-2 border rounded-lg cursor-pointer transition-all duration-200 ${
                  activeFilter === c.value
                    ? 'border-cyber-cyan bg-cyber-cyan/15 text-cyber-cyan font-bold'
                    : 'border-cyber-cyan/10 bg-cyber-panel text-cyber-slate hover:text-cyber-text'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

        </div>

        {/* Blog Posts Grid */}
        <div className="space-y-6">
          {filteredPosts.length > 0 ? (
            [...filteredPosts].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).map(post => (
              <article
                key={post.slug}
                className="cyber-panel p-6 rounded-xl border border-cyber-cyan/10 hover:border-cyber-cyan/35 hover:shadow-lg hover:shadow-cyber-cyan/5 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap gap-2 items-center text-sm font-mono">
                      <span className="flex items-center gap-1 text-cyber-slate">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date} · {readingTime(post.content)} min read
                      </span>
                      <span className="text-cyber-cyan/30">•</span>
                      <span className="text-cyber-cyan uppercase font-bold">{post.category}</span>
                    </div>

                    <h2 className="text-lg font-bold font-display text-cyber-text">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-base sm:text-lg text-cyber-slate leading-relaxed">
                      {post.summary}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="px-1.5 py-0.5 rounded border border-cyber-slate/20 bg-cyber-panel text-xs font-mono text-cyber-slate">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    aria-label={"Read "+post.title} href={`/blog/${post.slug}`}
                    onClick={() => playKeyPress()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-cyber-cyan/20 bg-cyber-cyan/5 hover:bg-cyber-cyan/15 text-cyber-cyan font-mono text-xs font-bold hover:scale-105 transition-all shrink-0 self-stretch md:self-center justify-center"
                  >
                    Read article
                    <ChevronRight className="w-4 h-4 " />
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="p-12 text-center text-xs text-cyber-slate font-mono border border-dashed border-cyber-cyan/15 rounded-xl">
              No articles match. <button className="text-cyber-cyan" onClick={()=>{setSearch("");setActiveFilter("all")}}>Show all articles</button>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
