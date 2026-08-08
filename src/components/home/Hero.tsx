import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Sun, ShieldCheck, PlayCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

const HERO_TICKERS = [
  'Accelerating 500+ GW of Clean Solar Deployment',
  'Advocating Bipartisan Federal & State Clean Energy Tax Policies',
  'Modernizing National Transmission Interconnect Queues',
  'Building Resilient Domestic Energy Storage & Supply Chains'
];

export const Hero: React.FC = () => {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % HERO_TICKERS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-white text-slate-900 -mt-[84px] pt-[84px]">
      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col items-start">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-950/80 border border-sky-500/40 text-sky-300 text-xs sm:text-sm font-semibold mb-6 shadow-soft backdrop-blur-md"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] animate-ping" />
          <span>Chhattisgarh's Trusted Platform for the Solar & Renewable Energy Industry.</span>
        </motion.div>

        {/* Dynamic Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 max-w-4xl leading-[1.1]"
        >
          Powering Chhattisgarh's <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-slate-500 to-slate-950">
            Clean Energy Future
          </span>
        </motion.h1>

        {/* Animated Subheading Ticker */}
        <div className="h-16 sm:h-12 my-6 max-w-3xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={tickerIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-lg sm:text-2xl text-slate-700 font-medium leading-snug flex items-center gap-3"
            >
              <span className="text-[#F59E0B] text-2xl font-bold">&bull;</span>
              {HERO_TICKERS[tickerIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 w-full sm:w-auto"
        >
          <Link to="/membership">
            <Button
              variant="accent"
              size="lg"
              className="w-full sm:w-auto"
              icon={<ShieldCheck className="w-5 h-5 text-slate-950" />}
            >
              Become an Alliance Member
            </Button>
          </Link>

          <Link to="/Chhattisgarh">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-slate-300 text-slate-950 hover:bg-slate-100 hover:border-slate-400"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              Explore Policy & Work
            </Button>
          </Link>

          <button
            onClick={() => setIsVideoModalOpen(true)}
            className="flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-950 text-base font-semibold backdrop-blur-md border border-slate-200 transition-all cursor-pointer"
          >
            <PlayCircle className="w-6 h-6 text-[#F59E0B]" />
            <span>Watch Industry Film (2 min)</span>
          </button>
        </motion.div>

        {/* Trust Badges Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl text-slate-300 text-xs sm:text-sm font-medium"
        >
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-[#F59E0B]" />
            <span>1,000+ Corporate Members</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <span>50 State Legislative Coverage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            <span>$340B Private Capital Mobilized</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            <span>FERC Regulatory Representative</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#statistics"
        aria-label="Scroll down to statistics"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors animate-bounce p-2"
      >
        <ChevronDown className="w-8 h-8" />
      </a>

      {/* Video Modal Lightbox */}
      <Modal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title="Chhattisgarh Solar Business Welfare Association: Leading Chhattisgarh's Clean Energy Workforce"
      >
        <div className="aspect-video rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center relative">
          <iframe
            className="w-full h-full"
            src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
            title="Clean Energy Industry Documentary Preview"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </Modal>
    </section>
  );
};

