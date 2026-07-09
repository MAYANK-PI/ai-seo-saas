import React, { useState } from 'react';
import { 
  Sparkles, ShieldCheck, Gauge, Layers, FileText, Eye, Code, 
  Search, FileEdit, Smartphone, LayoutGrid, RotateCcw, 
  BarChart, Moon, Link2, AlertCircle, FileSearch, CheckSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FeatureItem {
  name: string;
  desc: string;
  icon: React.ComponentType<any>;
}

interface CategoryGroup {
  id: string;
  title: string;
  desc: string;
  features: FeatureItem[];
}

export const Features: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories: CategoryGroup[] = [
    {
      id: 'ai',
      title: 'AI Copywriting & Suggestions',
      desc: 'Let our custom AI agents formulate perfect metadata and descriptions.',
      features: [
        { name: 'AI SEO Audit', desc: 'Runs real-time machine learning audits prioritizing your issues.', icon: Sparkles },
        { name: 'Meta Title Generator', desc: 'Creates catchy, CTR-optimized page titles using page scraping.', icon: FileEdit },
        { name: 'Meta Description Generator', desc: 'Crafts rich summaries optimized to increase click-through rates.', icon: FileText },
        { name: 'Content Optimization', desc: 'Analyzes copy for readability, formatting, and key terms.', icon: CheckSquare },
        { name: 'Keyword Suggestions', desc: 'Discovers high-volume, low-competition keywords in your niche.', icon: Search },
        { name: 'Image Alt Generator', desc: 'Auto-describes graphic layouts for screen-readers and image search.', icon: Eye }
      ]
    },
    {
      id: 'crawl',
      title: 'Technical Crawling',
      desc: 'Verify file configuration, link health, sitemaps, and indexing instructions.',
      features: [
        { name: 'Technical SEO Scanner', desc: 'Checks redirects, SSL, protocols, and overall indexing.', icon: FileSearch },
        { name: 'Schema Generator', desc: 'Creates rich structured JSON-LD data markup code.', icon: Code },
        { name: 'Broken Link Checker', desc: 'Locates dead hyperlinks to prevent domain crawl penalties.', icon: AlertCircle },
        { name: 'Heading Structure Analysis', desc: 'Validates tag structure, ensuring a single H1 per landing page.', icon: Layers },
        { name: 'Canonical Checker', desc: 'Checks for duplicate pages to avoid self-cannibalization.', icon: Link2 },
        { name: 'Robots.txt Validation', desc: 'Verifies crawler instructions to guarantee correct indexing.', icon: ShieldCheck },
        { name: 'XML Sitemap Checker', desc: 'Validates site outline layout structure for search spiders.', icon: LayoutGrid }
      ]
    },
    {
      id: 'performance',
      title: 'Speed & Core Web Vitals',
      desc: 'Audit assets, compression rates, script sizes, and viewport metrics.',
      features: [
        { name: 'Performance Analysis', desc: 'Measures bundle sizes, compression rates, and caching settings.', icon: Gauge },
        { name: 'Core Web Vitals', desc: 'Tracks real-time speed indexes (FCP, LCP, CLS) for mobile ranking.', icon: Smartphone }
      ]
    },
    {
      id: 'utility',
      title: 'Reporting & Dashboard Utilities',
      desc: 'Download reports, inspect historic audits, and monitor analytics.',
      features: [
        { name: 'PDF SEO Reports', desc: 'Generates professional PDF audit summaries to present to clients.', icon: FileText },
        { name: 'Scan History', desc: 'Logs prior scans to measure optimization progress over time.', icon: RotateCcw },
        { name: 'Dashboard Analytics', desc: 'Unified workspace showing overall score trends and issues.', icon: BarChart },
        { name: 'Dark Mode', desc: 'Sleek dark themes matching Vercel, Linear, and modern SaaS panels.', icon: Moon },
        { name: 'Internal Linking Suggestions', desc: 'Identifies contextual link opportunities between internal pages.', icon: Link2 }
      ]
    }
  ];

  // Flatten features for the 'all' category view
  const allFeatures = categories.flatMap(cat => cat.features);

  const getFilteredFeatures = () => {
    if (activeCategory === 'all') return allFeatures;
    return categories.find(cat => cat.id === activeCategory)?.features || [];
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Advanced Features for Growth
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A comprehensive suite of technical SEO tools, copywriting helpers, performance trackers, and client reporting features.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-3xl mx-auto p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeCategory === 'all'
                ? 'bg-white dark:bg-slate-950 text-blue-600 dark:text-cyan-400 shadow-md'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            All Tools ({allFeatures.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat.id
                  ? 'bg-white dark:bg-slate-950 text-blue-600 dark:text-cyan-400 shadow-md'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {cat.id === 'ai' ? 'AI' : cat.id === 'crawl' ? 'Crawl' : cat.id === 'performance' ? 'Speed' : 'Utility'}
            </button>
          ))}
        </div>

        {/* Feature Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {getFilteredFeatures().map((feat) => {
              const Icon = feat.icon;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={feat.name}
                  className="premium-border-card glass-card rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5 duration-300 flex flex-col justify-start text-left bg-white dark:bg-slate-950"
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-cyan-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-800 dark:text-white leading-tight">
                      {feat.name}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
