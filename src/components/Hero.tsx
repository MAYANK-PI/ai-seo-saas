import React, { useState } from 'react';
import { ArrowRight, Check, Search, BarChart3, AlertCircle, FileCheck, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onStartScan: (url: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartScan }) => {
  const [inputUrl, setInputUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl) {
      setError('Please enter a website URL');
      return;
    }

    // Basic URL validation
    let formattedUrl = inputUrl.trim();
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = 'https://' + formattedUrl;
    }

    try {
      const parsed = new URL(formattedUrl);
      if (!parsed.hostname.includes('.')) {
        setError('Please enter a valid website domain');
        return;
      }
      setError('');
      onStartScan(parsed.hostname);
    } catch {
      setError('Please enter a valid URL');
    }
  };

  const handleSampleReportClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#live-report');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background glow effects */}
      <div className="glow-glow w-[350px] h-[350px] bg-blue-500 top-20 left-1/4" />
      <div className="glow-glow w-[400px] h-[400px] bg-purple-500 bottom-10 right-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Tag / Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-start items-center gap-1.5 px-3 py-1 mb-6 rounded-full text-xs font-semibold text-blue-700 bg-blue-50 dark:text-cyan-400 dark:bg-cyan-950/40 border border-blue-200/50 dark:border-cyan-800/30"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500 dark:bg-cyan-400"></span>
              </span>
              Next-Gen AI SEO Analysis
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight mb-6"
            >
              Free AI SEO Audit in <br className="hidden sm:inline" />
              <span className="text-gradient">Under 30 Seconds</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-8 leading-relaxed"
            >
              Analyze your website using AI. Find technical SEO issues, improve rankings, optimize content, and download a professional SEO report instantly.
            </motion.p>

            {/* URL Input Form */}
            <motion.form
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              onSubmit={handleSubmit}
              className="w-full max-w-xl mb-6"
            >
              <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl glass-card border border-slate-200/60 dark:border-slate-800/60 focus-within:ring-2 focus-within:ring-blue-500/40">
                <div className="relative flex-grow flex items-center">
                  <Search className="absolute left-3 w-5 h-5 text-slate-400 dark:text-slate-500" />
                  <input
                    type="text"
                    value={inputUrl}
                    onChange={(e) => {
                      setInputUrl(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="https://example.com"
                    className="w-full pl-10 pr-4 py-3 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 rounded-xl transition-all shadow-md shadow-blue-500/10 dark:shadow-cyan-500/10 flex items-center justify-center gap-1.5 shrink-0"
                >
                  Analyze Website
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {error && (
                <p className="text-sm font-semibold text-rose-500 mt-2 ml-2 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </p>
              )}
            </motion.form>

            {/* Action buttons under form */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 mb-8"
            >
              <button
                onClick={handleSampleReportClick}
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              >
                View Sample Report
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Bullet List */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-x-6 gap-y-3"
            >
              {[
                'No Credit Card Required',
                'Free SEO Report',
                'AI Recommendations',
              ].map((bullet) => (
                <div key={bullet} className="flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  {bullet}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Dashboard Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Decorative background gradients */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 dark:from-cyan-500/15 dark:to-blue-500/15 rounded-3xl blur-2xl -z-10 transform scale-105" />

            <div className="glass-card rounded-3xl border border-slate-200/60 dark:border-slate-800/60 p-6 shadow-2xl relative">
              {/* Card Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-200/50 dark:border-slate-800/50 mb-6">
                <div>
                  <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Global Analytics</p>
                  <h4 className="text-base font-bold text-slate-800 dark:text-white font-mono">dashboard_v2.json</h4>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
              </div>

              {/* Main Score Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                
                {/* Radial Score Widget */}
                <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/30 dark:border-slate-800/30">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">Overall SEO Score</p>
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    {/* SVG circular bar */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        className="stroke-slate-200 dark:stroke-slate-800"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        className="stroke-blue-600 dark:stroke-cyan-400"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray="251.2"
                        initial={{ strokeDashoffset: 251.2 }}
                        animate={{ strokeDashoffset: 251.2 * (1 - 0.92) }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center text-center">
                      <span className="font-display font-extrabold text-2xl text-slate-800 dark:text-white">92</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">/100</span>
                    </div>
                  </div>
                </div>

                {/* Score Categories Bar Widget */}
                <div className="flex flex-col justify-center gap-4">
                  {[
                    { label: 'Performance', val: 95, color: 'bg-emerald-500' },
                    { label: 'Accessibility', val: 98, color: 'bg-indigo-500' },
                    { label: 'Best Practices', val: 100, color: 'bg-violet-500' },
                  ].map((category) => (
                    <div key={category.label}>
                      <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                        <span>{category.label}</span>
                        <span>{category.val}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full ${category.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${category.val}%` }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Issue Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 shrink-0">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg text-rose-700 dark:text-rose-300 font-mono leading-none">7</h5>
                    <p className="text-[11px] font-semibold text-rose-600/80 dark:text-rose-400/80 mt-0.5 uppercase tracking-wider">Issues Found</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg text-emerald-700 dark:text-emerald-300 font-mono leading-none">54</h5>
                    <p className="text-[11px] font-semibold text-emerald-600/80 dark:text-emerald-400/80 mt-0.5 uppercase tracking-wider">Passed Checks</p>
                  </div>
                </div>
              </div>

              {/* Floating widget element to create 3D layered SaaS effect */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -right-6 hidden sm:flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-slate-950 shadow-xl border border-slate-200/50 dark:border-slate-800/50 max-w-[200px]"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white shrink-0 shadow-md shadow-indigo-500/10">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Page Index</p>
                  <p className="text-xs font-bold text-slate-800 dark:text-white mt-1">99.8% Optimized</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};
