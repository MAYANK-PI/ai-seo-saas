import React, { useState } from 'react';
import { 
  ArrowDownToLine, CheckCircle2, AlertTriangle, XCircle, Info, Copy, Check, 
  Sparkles, Code2, Globe2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LiveReportProps {
  domain: string;
}

interface SuggestionItem {
  id: string;
  title: string;
  type: 'critical' | 'warning' | 'info';
  impact: 'High' | 'Medium' | 'Low';
  description: string;
  aiFix: string;
  codeSnippet?: string;
}

export const LiveReport: React.FC<LiveReportProps> = ({ domain }) => {
  const [expandedSuggestion, setExpandedSuggestion] = useState<string | null>('meta-desc');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isPdfDownloading, setIsPdfDownloading] = useState(false);

  const displayDomain = domain || 'example.com';

  const suggestions: SuggestionItem[] = [
    {
      id: 'meta-desc',
      title: 'Missing Meta Description Tag',
      type: 'critical',
      impact: 'High',
      description: 'Your homepage does not contain a meta description. This prevents search engines from displaying a custom summary for your site under the search results, which drastically lowers your organic Click-Through-Rate (CTR).',
      aiFix: `Add a description meta tag in the <head> of your HTML. SEO Eagle AI generated this description tailored to ${displayDomain}:`,
      codeSnippet: `<meta name="description" content="Discover professional solutions and modern updates on ${displayDomain}. Explore our offerings and elevate your digital experience today!" />`
    },
    {
      id: 'h1-structure',
      title: 'Optimize Heading Structure (Multiple H1 Tags)',
      type: 'warning',
      impact: 'Medium',
      description: 'We detected multiple <h1> headings on your page. Search engines prefer a single <h1> heading representing the main topic, with secondary sections utilizing <h2> through <h6>.',
      aiFix: 'Consolidate headings to ensure only the main hero title uses <h1>, and demote secondary page headings:',
      codeSnippet: `<!-- Replace -->\n<h1>Secondary Feature Title</h1>\n\n<!-- With -->\n<h2>Secondary Feature Title</h2>`
    },
    {
      id: 'image-alt',
      title: 'Unoptimized & Large Images (Missing Alt Tags)',
      type: 'critical',
      impact: 'High',
      description: 'Several images are missing "alt" attributes. Alt text is essential for web accessibility and helps search crawlers index your image content for Google Image search results.',
      aiFix: 'Include meaningful image alt descriptions. We recommend converting PNGs/JPEGs to next-gen formats like WebP or AVIF to save bandwidth.',
      codeSnippet: `<img src="/images/hero-banner.webp" alt="SEO Eagle AI analytical dashboard displaying search keywords" width="800" height="400" />`
    },
    {
      id: 'schema-markup',
      title: 'Missing JSON-LD Schema Markup',
      type: 'warning',
      impact: 'Medium',
      description: 'No structured data was detected. Schema markup assists search crawlers in understanding your business structure, triggering rich snippets, FAQ dropdowns, and reviews in search engine results pages (SERPs).',
      aiFix: 'Inject this JSON-LD schema into your document head to classify your website as an Organization:',
      codeSnippet: `<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "SEO Eagle AI Client",\n  "url": "https://${displayDomain}",\n  "logo": "https://${displayDomain}/logo.png"\n}\n</script>`
    },
    {
      id: 'js-size',
      title: 'Reduce Large Unused JavaScript Bundle Size',
      type: 'info',
      impact: 'Low',
      description: 'Your page loads 482KB of Javascript. Delaying non-critical scripts will decrease First Contentful Paint (FCP) and Time to Interactive (TTI), directly boosting Core Web Vitals score.',
      aiFix: 'Defer non-essential scripts like tracking codes and third-party widgets using the defer or async attributes:',
      codeSnippet: `<script src="/js/analytics-tracker.js" defer></script>`
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadPdf = () => {
    setIsPdfDownloading(true);
    // Simulate generation and download
    setTimeout(() => {
      setIsPdfDownloading(false);
      
      // Simple mock file trigger
      const element = document.createElement("a");
      const file = new Blob([
        `SEO Eagle AI - SEO Audit Report\n\n` +
        `Domain: ${displayDomain}\n` +
        `SEO Score: 92/100\n` +
        `Performance: 91/100\n` +
        `Accessibility: 98/100\n` +
        `Technical Issues: 5 (1 Critical, 2 Warnings, 2 Info)\n\n` +
        `AI Recommendations:\n` +
        `1. Missing Meta Description Tag - High Impact\n` +
        `2. Multiple H1 Tags - Medium Impact\n` +
        `3. Unoptimized Images - High Impact\n` +
        `4. JSON-LD Schema - Medium Impact\n` +
        `5. Reduce Javascript - Low Impact`
      ], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${displayDomain}-seo-audit.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 2000);
  };

  return (
    <section id="live-report" className="py-24 bg-slate-50/50 dark:bg-slate-900/30 border-y border-slate-200/50 dark:border-slate-800/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 rounded-full text-xs font-semibold text-purple-700 bg-purple-50 dark:text-purple-300 dark:bg-purple-950/40 border border-purple-200/40 dark:border-purple-800/30">
            <Sparkles className="w-3.5 h-3.5" />
            Live Audit Report Demo
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Explore a Realistic SEO Audit
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg">
            This is exactly how your report looks. Enter any website above to check it live, or explore our generated sample below.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950 shadow-2xl overflow-hidden max-w-5xl mx-auto">
          
          {/* Dashboard Top bar */}
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200/70 dark:border-slate-800/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-cyan-400 shrink-0">
                <Globe2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">audited domain</p>
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-white mt-1 font-mono">
                  {displayDomain}
                </h3>
              </div>
            </div>
            
            <button
              onClick={handleDownloadPdf}
              disabled={isPdfDownloading}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition-all shadow-sm focus:ring-2 focus:ring-blue-500/40 disabled:opacity-50"
            >
              {isPdfDownloading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                  Generating Report...
                </>
              ) : (
                <>
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  Download SEO Report
                </>
              )}
            </button>
          </div>

          {/* Dashboard Main Stats */}
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-slate-800/80">
            
            {/* SEO Score Gauge (Col Span 4) */}
            <div className="md:col-span-4 p-8 flex flex-col items-center justify-center text-center bg-slate-50/30 dark:bg-slate-950/30">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">Overall Score</span>
              
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    className="stroke-slate-100 dark:stroke-slate-900"
                    strokeWidth="7"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    className="stroke-emerald-500"
                    strokeWidth="7"
                    fill="transparent"
                    strokeDasharray="263.89"
                    strokeDashoffset={263.89 * (1 - 0.92)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="font-display font-extrabold text-4xl text-slate-800 dark:text-white">92</span>
                  <span className="text-[11px] font-bold text-emerald-500 uppercase mt-0.5">Optimal</span>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <div className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  SEO: 92/100
                </div>
                <div className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  Speed: 91/100
                </div>
              </div>
            </div>

            {/* Performance Gauges (Col Span 4) */}
            <div className="md:col-span-4 p-8 flex flex-col justify-center gap-6">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block text-center md:text-left mb-2">Category Scores</span>
              
              {[
                { label: 'Performance', score: 91, color: 'stroke-emerald-500' },
                { label: 'Accessibility', score: 98, color: 'stroke-emerald-500' },
                { label: 'Best Practices', score: 100, color: 'stroke-emerald-500' },
              ].map((category) => (
                <div key={category.label} className="flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{category.label}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-2 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden shrink-0">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${category.score}%` }} />
                    </div>
                    <span className="font-mono text-sm font-bold text-slate-800 dark:text-slate-200 w-8 text-right">
                      {category.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Issues Summary & Status (Col Span 4) */}
            <div className="md:col-span-4 p-8 flex flex-col justify-center gap-4">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block text-center md:text-left mb-2">Audit Statistics</span>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 flex flex-col">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-rose-500 uppercase">Critical</span>
                    <XCircle className="w-3.5 h-3.5 text-rose-500" />
                  </div>
                  <span className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-400">1</span>
                </div>

                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 flex flex-col">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-amber-500 uppercase">Warnings</span>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  <span className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-400">2</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-900/20 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <span className="block text-xs font-bold text-emerald-800 dark:text-emerald-400 leading-none">Passed Checks</span>
                  <span className="block text-sm font-semibold font-mono text-slate-600 dark:text-slate-400 mt-1">54 audits successfully verified</span>
                </div>
              </div>
            </div>

          </div>

          {/* Dashboard AI suggestions Accordion */}
          <div className="border-t border-slate-200/80 dark:border-slate-800/80">
            
            {/* Section heading */}
            <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-900/20 border-b border-slate-200/60 dark:border-slate-800/50 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">AI Generated Action Items</h4>
            </div>

            {/* Accordion container */}
            <div className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {suggestions.map((item) => {
                const isExpanded = expandedSuggestion === item.id;
                const isCopied = copiedId === item.id;

                return (
                  <div key={item.id} className="transition-colors">
                    {/* Accordion Header */}
                    <button
                      onClick={() => setExpandedSuggestion(isExpanded ? null : item.id)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-all focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        {item.type === 'critical' ? (
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                        ) : item.type === 'warning' ? (
                          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                        ) : (
                          <Info className="w-5 h-5 text-blue-500 shrink-0" />
                        )}
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                          {item.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Impact Tag */}
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          item.impact === 'High' 
                            ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400' 
                            : item.impact === 'Medium'
                              ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400'
                              : 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400'
                        }`}>
                          {item.impact} Impact
                        </span>
                        
                        {/* Expand Icon */}
                        <svg
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                            isExpanded ? 'transform rotate-180' : ''
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>

                    {/* Accordion Content */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden bg-slate-50/50 dark:bg-slate-900/10"
                        >
                          <div className="px-6 pb-6 pt-2 space-y-4 border-t border-slate-200/30 dark:border-slate-800/20">
                            
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              {item.description}
                            </p>

                            <div className="p-4 rounded-xl bg-blue-50/30 dark:bg-slate-900/80 border border-blue-100/40 dark:border-slate-800/60">
                              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-cyan-400 mb-2">
                                <Sparkles className="w-3.5 h-3.5" />
                                AI SUGGESTED FIX
                              </div>
                              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                                {item.aiFix}
                              </p>

                              {item.codeSnippet && (
                                <div className="relative rounded-lg bg-slate-950 text-slate-200 font-mono text-xs overflow-hidden border border-slate-800">
                                  {/* Code Header */}
                                  <div className="flex justify-between items-center px-4 py-2 bg-slate-900 border-b border-slate-800 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                    <span className="flex items-center gap-1.5">
                                      <Code2 className="w-3.5 h-3.5 text-slate-400" />
                                      html code block
                                    </span>
                                    <button
                                      onClick={() => handleCopy(item.id, item.codeSnippet || '')}
                                      className="flex items-center gap-1 hover:text-white transition-colors"
                                    >
                                      {isCopied ? (
                                        <>
                                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                                          Copied
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3.5 h-3.5" />
                                          Copy Code
                                        </>
                                      )}
                                    </button>
                                  </div>
                                  {/* Code Body */}
                                  <pre className="p-4 overflow-x-auto whitespace-pre-wrap select-all">
                                    <code>{item.codeSnippet}</code>
                                  </pre>
                                </div>
                              )}
                            </div>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
