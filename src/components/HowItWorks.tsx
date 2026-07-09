import React from 'react';
import { MousePointerClick, Cpu, FileSpreadsheet } from 'lucide-react';
import { motion } from 'framer-motion';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Enter Website URL',
      desc: 'Paste your website address into the input field above or below. No signup or credentials required.',
      icon: MousePointerClick,
      color: 'from-blue-500 to-indigo-500',
      bgGlow: 'bg-blue-500/10'
    },
    {
      step: '02',
      title: 'AI Scans Website',
      desc: 'Our cloud-based crawler scans your entire codebase, verifying performance metrics and accessibility tags.',
      icon: Cpu,
      color: 'from-indigo-500 to-purple-500',
      bgGlow: 'bg-purple-500/10'
    },
    {
      step: '03',
      title: 'Receive AI Report',
      desc: 'Get a comprehensive quality score and dynamic AI fix snippets you can copy straight into your app.',
      icon: FileSpreadsheet,
      color: 'from-purple-500 to-pink-500',
      bgGlow: 'bg-pink-500/10'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Subtle background circle decoration */}
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-1/3 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Audit your website in three simple steps. We handle the heavy lifting and serve you clean, developer-friendly actions.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connecting gradient line (hidden on mobile) */}
          <div className="hidden lg:block absolute top-[5.25rem] left-[15%] right-[15%] h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 -z-10 opacity-30" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex flex-col items-center text-center relative group"
                >
                  {/* Step Bubble */}
                  <div className="relative mb-6">
                    {/* Glowing outer aura */}
                    <div className={`absolute -inset-2 rounded-2xl ${item.bgGlow} opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300`} />
                    
                    <div className={`relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-xl shadow-indigo-500/10 group-hover:scale-105 transition-transform duration-300`}>
                      <Icon className="w-9 h-9" />
                    </div>

                    {/* Step floating badge */}
                    <span className="absolute -top-3.5 -right-3.5 flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-black font-mono border-2 border-white dark:border-slate-950 shadow-md">
                      {item.step}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
