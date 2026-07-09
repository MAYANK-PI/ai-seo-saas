import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Pricing: React.FC = () => {
  const tiers = [
    {
      name: 'Free Plan',
      price: '$0',
      period: 'forever',
      desc: 'Perfect for inspecting individual portfolios and testing tag structures.',
      features: [
        '3 Website Scans Daily',
        'Basic SEO Audit',
        'Overall SEO Score',
        'AI Summary Suggestions',
        'Sample Downloadable PDF',
      ],
      buttonText: 'Start Free',
      highlighted: false,
      ctaLink: '#home'
    },
    {
      name: 'Professional Plan',
      price: '$19',
      period: 'per month',
      desc: 'Ideal for agencies, startup founders, and active developers.',
      features: [
        'Unlimited Website Scans',
        'Complete AI SEO Audit',
        'Editable AI Recommendation blocks',
        'Download Unlimited PDF Reports',
        'Persistent Scan History',
        'Priority 24/7 Slack Support',
      ],
      buttonText: 'Join Beta',
      highlighted: true,
      ctaLink: '#cta'
    }
  ];

  const handleCta = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="glow-glow w-[350px] h-[350px] bg-blue-500/5 top-1/3 left-10" />
      <div className="glow-glow w-[350px] h-[350px] bg-purple-500/5 bottom-10 right-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Start completely free to test your layout scores, then scale up as your digital footprint grows.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 relative ${
                tier.highlighted
                  ? 'border-blue-500 dark:border-cyan-500 shadow-2xl bg-white dark:bg-slate-950 scale-105 z-10'
                  : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md shadow-sm'
              }`}
            >
              {/* Highlight Badge */}
              {tier.highlighted && (
                <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 px-3.5 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-500 dark:to-blue-600 shadow-md">
                  <Sparkles className="w-3 h-3 fill-white/20" />
                  Popular - Join Beta
                </span>
              )}

              <div>
                <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white mb-2">
                  {tier.name}
                </h3>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 min-h-[32px]">
                  {tier.desc}
                </p>

                {/* Price Display */}
                <div className="flex items-baseline gap-1.5 mb-8">
                  {tier.highlighted && (
                    <span className="text-sm font-semibold text-slate-400 dark:text-slate-500 line-through mr-1">$49</span>
                  )}
                  <span className="font-display font-extrabold text-5xl text-slate-900 dark:text-white">{tier.price}</span>
                  <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">/{tier.period}</span>
                </div>

                {/* Feature checklist */}
                <div className="space-y-4 mb-8">
                  {tier.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-3">
                      <div className={`flex items-center justify-center w-5 h-5 rounded-full shrink-0 mt-0.5 ${
                        tier.highlighted
                          ? 'bg-blue-100 dark:bg-cyan-950/50 text-blue-600 dark:text-cyan-400'
                          : 'bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400'
                      }`}>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <a
                href={tier.ctaLink}
                onClick={(e) => handleCta(e, tier.ctaLink)}
                className={`w-full py-3.5 text-center text-sm font-bold rounded-xl transition-all shadow-md focus:ring-2 block ${
                  tier.highlighted
                    ? 'bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white shadow-blue-500/10 dark:shadow-cyan-500/10 focus:ring-blue-500/40'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 focus:ring-slate-500/35'
                }`}
              >
                {tier.buttonText}
              </a>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
