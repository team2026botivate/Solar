import React from 'react';
import { PARTNERS_DATA } from '../../data/mockData';

export const PartnersSection: React.FC = () => {
  return (
    <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Trusted by 1,000+ Clean Energy Corporate Leaders & Financiers
        </span>
      </div>

      {/* Marquee Track */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Gradient Shadows */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center gap-12 sm:gap-16">
          {[...PARTNERS_DATA, ...PARTNERS_DATA].map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              className="flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-sm shrink-0 grayscale hover:grayscale-0 hover:border-slate-300/60 hover:bg-slate-100 transition-all"
            >
              <div className="w-3 h-3 rounded-full bg-slate-500" />
              <span className="font-extrabold text-sm sm:text-base text-slate-800 tracking-wider">
                {partner.logoText}
              </span>
              <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-200 px-1.5 py-0.5 rounded">
                {partner.tier}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

