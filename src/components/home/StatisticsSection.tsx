import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { Sun, TrendingUp, Users, Leaf, ArrowUpRight } from 'lucide-react';
import { STATISTICS_DATA } from '../../data/mockData';
import { Card } from '../ui/Card';
import { fadeUp, staggerContainer } from '../../animations/variants';

export const StatisticsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun':
        return <Sun className="w-8 h-8 text-[#F59E0B]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-8 h-8 text-[#2563EB]" />;
      case 'Users':
        return <Users className="w-8 h-8 text-[#1E3A8A]" />;
      case 'Leaf':
        return <Leaf className="w-8 h-8 text-sky-500" />;
      default:
        return <Sun className="w-8 h-8 text-[#F59E0B]" />;
    }
  };

  return (
    <section id="statistics" className="py-20 lg:py-28 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#1E3A8A] font-extrabold text-xs uppercase tracking-widest bg-sky-100/80 px-4 py-1.5 rounded-full">
            National Impact & Market Intelligence
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Clean Energy by the Numbers
          </h2>
          <p className="text-slate-600 text-lg mt-4 leading-relaxed">
            Propelling zero-emission power across all 50 states through massive private sector capital mobilization and technology scaling.
          </p>
        </motion.div>

        {/* 4 Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {STATISTICS_DATA.map((stat) => (
            <motion.div key={stat.id} variants={fadeUp}>
              <Card className="h-full flex flex-col justify-between group hover:border-[#2563EB] relative overflow-hidden">
                {/* Decorative background glow on hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100/50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 bg-sky-50 rounded-2xl group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors duration-300">
                      {getIcon(stat.iconName)}
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-[#2563EB] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>

                  {/* Counter Number */}
                  <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight flex items-baseline gap-1">
                    {stat.prefix && <span className="text-[#1E3A8A]">{stat.prefix}</span>}
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      enableScrollSpy
                      scrollSpyOnce
                    />
                    {stat.suffix && <span className="text-[#2563EB]">{stat.suffix}</span>}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mt-2">{stat.label}</h3>
                  <p className="text-slate-500 text-sm mt-2 leading-relaxed">{stat.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#1E3A8A] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Verified Q2 2026 Dataset</span>
                  <span>&rarr;</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

