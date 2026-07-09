import { useState } from 'react';
import { ArrowRight, Search, AlertCircle } from 'lucide-react';

interface CTAProps {
  onStartScan: (url: string) => void;
}

export const CTA: React.FC<CTAProps> = ({ onStartScan }) => {
  const [inputUrl, setInputUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl) {
      setError('Please enter a website URL');
      return;
    }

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

  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-full blur-3xl -z-10" />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-white p-8 sm:p-12 md:p-16 shadow-2xl relative overflow-hidden text-center max-w-5xl mx-auto">
          {/* Subtle grid lines background overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 -z-10" />
          
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            
            {/* Tag */}
            <span className="px-3 py-1 mb-6 rounded-full text-xs font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-800/30">
              Boost Organic Performance
            </span>

            {/* Headline */}
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
              Ready to Improve Your Website SEO?
            </h2>
            
            <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-xl">
              Start your first AI SEO audit today. See exactly where your errors are and copy perfect tag fixes instantly.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="w-full max-w-xl mb-4">
              <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl bg-slate-950/70 border border-slate-800 focus-within:ring-2 focus-within:ring-cyan-500/40">
                <div className="relative flex-grow flex items-center">
                  <Search className="absolute left-3 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    value={inputUrl}
                    onChange={(e) => {
                      setInputUrl(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="https://example.com"
                    className="w-full pl-10 pr-4 py-3 bg-transparent text-white placeholder-slate-500 focus:outline-none text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 shrink-0"
                >
                  Analyze Website
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {error && (
                <p className="text-sm font-semibold text-rose-400 mt-2 text-left ml-2 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </p>
              )}
            </form>

            <p className="text-xs text-slate-500 mt-4">
              ✓ Free scan • ✓ Instant reports • ✓ No credit card required
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};
