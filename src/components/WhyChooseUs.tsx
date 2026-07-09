import React from 'react';
import { BrainCircuit, Zap, Lock, Award, LayoutDashboard, Coins } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhyChooseUs: React.FC = () => {
  const cards = [
    {
      title: 'AI Powered',
      desc: 'Deep integration of state-of-the-art language models ensures contextual tag suggestions that mimic expert human copywriters.',
      icon: BrainCircuit,
      glow: 'group-hover:shadow-purple-500/10'
    },
    {
      title: 'Fast Scans',
      desc: 'Our high-performance crawler queries DNS structures, tag layouts, and file configurations in seconds, not hours.',
      icon: Zap,
      glow: 'group-hover:shadow-blue-500/10'
    },
    {
      title: 'Privacy Focused',
      desc: 'We never crawl secure checkout paths or log customer cookies. Your audited data is private and encrypted.',
      icon: Lock,
      glow: 'group-hover:shadow-teal-500/10'
    },
    {
      title: 'Professional Reports',
      desc: 'Generate printable summaries with ready-to-copy source code blocks suitable to present straight to clients or developers.',
      icon: Award,
      glow: 'group-hover:shadow-pink-500/10'
    },
    {
      title: 'Simple Dashboard',
      desc: 'Forget confusing matrices and nested screens. We highlight exactly what needs fixing with actionable impact alerts.',
      icon: LayoutDashboard,
      glow: 'group-hover:shadow-amber-500/10'
    },
    {
      title: 'Affordable Pricing',
      desc: 'Run daily audits completely free. Upgrade to professional plans for bulk domains at a fraction of standard tool costs.',
      icon: Coins,
      glow: 'group-hover:shadow-emerald-500/10'
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-slate-50/30 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Why Choose Us?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            We focus on providing actionable, developer-friendly fixes with clean design, leaving complex bloated tools behind.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-2xl glass-card p-8 border border-slate-200/50 dark:border-slate-800/40 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-950"
              >
                {/* Floating Icon Box */}
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 mb-6 group-hover:scale-110 group-hover:bg-blue-600 dark:group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300 shadow-md">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-800 dark:text-white mb-3">
                  {card.title}
                </h3>
                
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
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
