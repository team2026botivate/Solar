import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { INITIATIVES_DATA } from '../../data/mockData';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { fadeUp } from '../../animations/variants';

export const InitiativesSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-900 font-extrabold text-xs uppercase tracking-widest">
            OUR INITIATIVES
          </span>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
            CGSBWA leads programs that create long-term value for businesses and society.
          </h3>
          <p className="text-slate-600 text-lg mt-4 leading-relaxed">
            Targeted multi-year programs designed to break down regulatory bottlenecks and accelerate clean power deployment.
          </p>
        </div>

        {/* Alternating Initiatives */}
        <div className="space-y-16 lg:space-y-24">
          {INITIATIVES_DATA.map((init, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={init.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={fadeUp}
              >
                <Card className="p-0 overflow-hidden border border-slate-200/80 shadow-soft-lg">
                  <div className={`grid grid-cols-1 lg:grid-cols-12 items-center`}>
                    {/* Image Column */}
                    <div
                      className={`lg:col-span-6 relative h-72 sm:h-96 lg:h-[480px] overflow-hidden ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <img src={init.image} alt={init.title}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                      
                      {/* Floating Impact Metric Badge */}
                      <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3">
                        <div className="p-2.5 bg-[#F59E0B] rounded-xl text-slate-950">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xl font-black text-slate-900">{init.impactMetric}</div>
                          <div className="text-xs text-slate-500 font-semibold">{init.impactLabel}</div>
                        </div>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`lg:col-span-6 p-8 sm:p-12 lg:p-14 ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-3">
                        <TrendingUp className="w-4 h-4" />
                        {init.subtitle}
                      </div>

                      <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                        {init.title}
                      </h3>

                      <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
                        {init.description}
                      </p>

                      <div className="mt-8">
                        <Link to={init.ctaLink}>
                          <Button variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
                            {init.ctaText}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

