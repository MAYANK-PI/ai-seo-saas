import React from 'react';
import { 
  ShieldCheck, Sparkles, Gauge, Tag, FileJson, Image, Smartphone, 
  Link2, Link2Off, TrendingUp 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const Trust: React.FC = () => {
  const cards = [
    {
      title: 'Technical SEO Analysis',
      desc: 'Deep crawl checks of HTTP protocols, canonical tags, indexing restrictions, and sitemaps.',
      icon: ShieldCheck,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/40 dark:text-cyan-400'
    },
    {
      title: 'AI SEO Recommendations',
      desc: 'Actionable instructions written by AI models designed specifically to maximize rankings.',
      icon: Sparkles,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/40 dark:text-purple-400'
    },
    {
      title: 'PageSpeed Insights',
      desc: 'Real-time performance checks mapping out LCP, FCP, CLS, and time-to-first-byte.',
      icon: Gauge,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400'
    },
    {
      title: 'Meta Tag Optimization',
      desc: 'Instant checks on titles, descriptions, and Open Graph tags for optimal social snippet indexing.',
      icon: Tag,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400'
    },
    {
      title: 'Schema Generator',
      desc: 'Check structured JSON-LD schema status to trigger search engine rich result boxes.',
      icon: FileJson,
      color: 'text-pink-500 bg-pink-50 dark:bg-pink-950/40 dark:text-pink-400'
    },
    {
      title: 'Image SEO',
      desc: 'Scans image alt-text, dimensions, compression levels, and modern WebP replacement needs.',
      icon: Image,
      color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400'
    },
    {
      title: 'Mobile SEO',
      desc: 'Audits responsiveness, viewport scales, font readability, and mobile touch element spacing.',
      icon: Smartphone,
      color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/40 dark:text-teal-400'
    },
    {
      title: 'Internal Linking',
      desc: 'Validates website folder structure, link densities, and anchor-tag descriptive keywords.',
      icon: Link2,
      color: 'text-sky-500 bg-sky-50 dark:bg-sky-950/40 dark:text-sky-400'
    },
    {
      title: 'Broken Link Detection',
      desc: 'Locates critical 404 broken urls to save user crawl budget and prevent design failures.',
      icon: Link2Off,
      color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-400'
    },
    {
      title: 'SEO Score',
      desc: 'Combines dozens of calculations into a single, standardized core quality percentage score.',
      icon: TrendingUp,
      color: 'text-violet-500 bg-violet-50 dark:bg-violet-950/40 dark:text-violet-400'
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Auditing Every SEO Factor
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Our search analysis engine runs deep crawls inspecting everything standard search engines evaluate, ensuring complete site health.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="premium-border-card glass-card rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5 duration-300 flex flex-col items-start text-left"
              >
                {/* Icon Circle */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 shrink-0 ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <h3 className="font-extrabold text-sm text-slate-800 dark:text-white mb-2 leading-tight">
                  {card.title}
                </h3>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-auto">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
