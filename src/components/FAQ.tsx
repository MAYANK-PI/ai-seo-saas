import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      q: 'How long does a scan take?',
      a: 'A standard SEO audit is completed in under 30 seconds. Our distributed crawlers connect to your host server, download key assets, analyze elements, and feed them to our AI model in real time.'
    },
    {
      q: 'Is it really free?',
      a: 'Yes, you can scan up to 3 domains daily completely free. We do not require a credit card. If you require bulk scanning, history tracking, or priority report exports, we offer an affordable Beta plan.'
    },
    {
      q: 'Do I need technical SEO knowledge?',
      a: 'Not at all! Traditional checkers throw confusing logs at you. SEO Eagle AI gives you a clear score out of 100, lists issues by severity, and explains in plain English exactly what to paste into your codebase.'
    },
    {
      q: 'Can I download reports?',
      a: 'Yes! Free plan users can download standard audit txt logs, while Professional tier members can generate full, high-fidelity PDF documents to share directly with team members, developers, or agency clients.'
    },
    {
      q: 'How does AI help improve SEO?',
      a: 'Instead of just flagging a missing tag, our integrated AI models analyze page context and write custom metadata tags (titles, descriptions, structured schema markup) for you, ready to copy and paste.'
    }
  ];

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-slate-50/30 dark:bg-slate-900/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 rounded-full text-xs font-semibold text-blue-700 bg-blue-50 dark:text-cyan-400 dark:bg-cyan-950/40 border border-blue-200/40 dark:border-cyan-850/30">
            <HelpCircle className="w-3.5 h-3.5" />
            Questions & Answers
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Got questions about how our AI crawlers compile reports? We have answered the most common items below.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-900/20 focus:outline-none"
                >
                  <span className="font-display font-extrabold text-base sm:text-lg text-slate-800 dark:text-white">
                    {faq.q}
                  </span>
                  
                  {/* Plus/Minus Icon */}
                  <div className={`w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0 ml-4 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}>
                    {isOpen ? (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 12H4" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-slate-100 dark:border-slate-900 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
