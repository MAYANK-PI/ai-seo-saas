import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { ThemeProvider } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Trust } from './components/Trust';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { LiveReport } from './components/LiveReport';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { AuditLoader } from './components/AuditLoader';

function App() {
  const [scannedDomain, setScannedDomain] = useState('example.com');
  const [tempDomain, setTempDomain] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const handleStartScan = (domain: string) => {
    setTempDomain(domain);
    setIsScanning(true);
  };

  const handleScanComplete = () => {
    setIsScanning(false);
    setScannedDomain(tempDomain);
    
    // Smooth scroll to the live report dashboard
    const reportSection = document.querySelector('#live-report');
    if (reportSection) {
      setTimeout(() => {
        reportSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
        
        {/* Navigation bar */}
        <Navbar />

        {/* Audit Progress Simulator Overlay */}
        <AuditLoader
          url={tempDomain}
          isOpen={isScanning}
          onComplete={handleScanComplete}
        />

        {/* Page Sections */}
        <main>
          {/* Hero Header */}
          <Hero onStartScan={handleStartScan} />

          {/* Quick Technical SEO Trust Indicators */}
          <Trust />

          {/* How Audit Pipeline Works */}
          <HowItWorks />

          {/* Bento Features Grid */}
          <Features />

          {/* Interactive Simulated Dashboard Report */}
          <LiveReport domain={scannedDomain} />

          {/* Why Choose Our Engine */}
          <WhyChooseUs />

          {/* Client Testimonials */}
          <Testimonials />

          {/* Pricing Grid */}
          <Pricing />

          {/* Collapsible FAQ list */}
          <FAQ />

          {/* Final Call to Action Form */}
          <CTA onStartScan={handleStartScan} />
        </main>

        {/* Global Directory Footer */}
        <Footer />

      </div>
      <Analytics />
      <SpeedInsights />
    </ThemeProvider>
  );
}

export default App;
