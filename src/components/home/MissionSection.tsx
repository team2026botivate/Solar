import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { fadeRight, fadeLeft } from '../../animations/variants';

export const MissionSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-white text-slate-900 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Visual Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeRight}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-sky-700/60 group">
              <img
                src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=80"
                alt="Renewable wind and solar energy farm landscape"
                className="w-full h-[450px] sm:h-[550px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

              {/* Floating Stat Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-xl rounded-2xl text-slate-900 shadow-2xl border border-slate-200/80">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#F59E0B] text-slate-950 rounded-xl font-bold">
                    <Award className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-slate-900">35+ Years of Leadership</div>
                    <div className="text-xs text-slate-600 font-medium mt-0.5">
                      Uniting solar manufacturers, installers, utility partners, and finance institutions.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeLeft}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-900 text-xs font-extrabold uppercase tracking-wider">
              <Target className="w-4 h-4 text-[#F59E0B]" />
              <span>Our Strategic Mission</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
              Building a Clean, Resilient & Equitable Chhattisgarhn Power Grid
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed">
              At Chhattisgarh Solar Business Welfare Association, we believe clean solar energy and battery storage are the backbone of 21st-century economic competitiveness. We work tirelessly to eliminate market barriers, defend critical tax incentives, and train the next generation of clean tech professionals.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-slate-950 text-base">Policy Advocacy & Direct Lobbying</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Representing renewable energy developers before Congress, FERC, Treasury, and state public utility commissions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-slate-950 text-base">Market Research & Economic Data</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Authoring trusted industry reports used by financial institutions, journalists, and government agencies worldwide.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-slate-950 text-base">Standards & Consumer Protection</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Establishing national ethical installation standards and consumer protection codes for residential and commercial adopters.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 flex items-center gap-4">
              <Link to="/about">
                <Button variant="accent" size="lg" icon={<ArrowRight className="w-5 h-5 text-slate-950" />}>
                  Learn About Our History & Leadership
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

