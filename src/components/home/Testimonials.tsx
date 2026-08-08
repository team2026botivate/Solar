import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/mockData';
import { Card } from '../ui/Card';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section className="py-20 lg:py-28 bg-white text-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#F59E0B] font-extrabold text-xs uppercase tracking-widest bg-slate-100 px-4 py-1.5 rounded-full border border-slate-200">
            Member Voice & Impact
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 mt-4 tracking-tight">
            What Our Alliance Members Say
          </h2>
        </div>

        {/* Carousel Card */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white text-slate-900 p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            <Quote className="w-16 h-16 text-slate-200 absolute top-6 right-6 pointer-events-none" />

            <div className="flex items-center gap-1 text-[#F59E0B] mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <p className="text-xl sm:text-2xl font-medium text-slate-800 leading-relaxed italic">
                  "{current.quote}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  <img
                    src={current.avatarUrl}
                    alt={current.author}
                    className="w-14 h-14 rounded-full object-cover border-2 border-slate-200"
                  />
                  <div>
                    <div className="font-extrabold text-slate-900 text-lg">{current.author}</div>
                    <div className="text-xs text-slate-500 font-semibold">
                      {current.role} • <span className="text-[#F59E0B] font-bold">{current.company}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <div className="flex items-center justify-end gap-3 mt-8">
              <button
                onClick={handlePrev}
                aria-label="Previous Testimonial"
                className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Testimonial"
                className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

