import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle2, Shield, Search, Cpu, Globe, Server } from 'lucide-react';

interface AuditLoaderProps {
  url: string;
  isOpen: boolean;
  onComplete: () => void;
}

export const AuditLoader: React.FC<AuditLoaderProps> = ({ url, isOpen, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    { text: 'Connecting to host server and securing headers...', icon: Server },
    { text: 'Crawling HTML elements, heading structure, and meta tags...', icon: Search },
    { text: 'Analyzing Core Web Vitals and site loading speeds...', icon: Globe },
    { text: 'Checking canonical structures, XML sitemaps, and robots.txt...', icon: Shield },
    { text: 'Synthesizing recommendations using SEO Eagle AI model...', icon: Cpu },
  ];

  useEffect(() => {
    if (!isOpen) return;

    // Reset states
    setCurrentStep(0);
    setProgress(0);

    // Increment progress and step indices
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 35); // Takes about 3.5 seconds to reach 100%

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(stepInterval);
        return prev;
      });
    }, 700);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [isOpen, steps.length]);

  // Handle completion when progress reaches 100
  useEffect(() => {
    if (progress === 100 && isOpen) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 500); // Small pause at 100% for impact
      return () => clearTimeout(timeout);
    }
  }, [progress, isOpen, onComplete]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-999 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-xl p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden"
        >
          {/* Scanning line animation */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500" />
          
          <div className="flex flex-col items-center text-center">
            {/* Pulsing Eye/Eagle Icon container */}
            <motion.div 
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 0 0px rgba(59, 130, 246, 0.2)", 
                  "0 0 0 12px rgba(59, 130, 246, 0)",
                  "0 0 0 0px rgba(59, 130, 246, 0.2)"
                ]
              }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-cyan-400 mb-6"
            >
              <Loader2 className="w-8 h-8 animate-spin" />
            </motion.div>

            <h3 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-2">
              Auditing Site SEO
            </h3>
            
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6 font-mono bg-slate-100 dark:bg-slate-950 px-3.5 py-1.5 rounded-lg border border-slate-200/50 dark:border-slate-800/50">
              {url}
            </p>

            {/* Progress bar */}
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-8 relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500" 
                style={{ width: `${progress}%` }}
                layoutId="progressBar"
              />
              {/* Glowing tip */}
              <div 
                className="absolute top-0 bottom-0 w-8 -ml-4 bg-white/40 blur-sm transition-all duration-75"
                style={{ left: `${progress}%` }}
              />
            </div>

            {/* Step list checklist */}
            <div className="w-full space-y-4 text-left">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                const isDone = idx < currentStep;
                const isActive = idx === currentStep;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0.5, x: -10 }}
                    animate={{ 
                      opacity: isActive || isDone ? 1 : 0.3,
                      x: 0,
                      scale: isActive ? 1.02 : 1
                    }}
                    className={`flex items-start gap-3 p-3 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-blue-50/50 dark:bg-slate-800/40 border border-blue-100/50 dark:border-slate-700/30' 
                        : 'border border-transparent'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : isActive ? (
                      <Loader2 className="w-5 h-5 text-blue-600 dark:text-cyan-400 animate-spin shrink-0 mt-0.5" />
                    ) : (
                      <Icon className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}

                    <div>
                      <p className={`text-sm font-semibold ${
                        isDone 
                          ? 'text-slate-700 dark:text-slate-300' 
                          : isActive 
                            ? 'text-blue-700 dark:text-cyan-300' 
                            : 'text-slate-400 dark:text-slate-600'
                      }`}>
                        {step.text}
                      </p>
                      {isActive && (
                        <p className="text-xs text-blue-500 dark:text-cyan-500 mt-0.5 animate-pulse font-mono">
                          Crawling page DOM nodes...
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
