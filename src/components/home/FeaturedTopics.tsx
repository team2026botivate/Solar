import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, BatteryCharging, Users, Factory, Sprout, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { TOPICS_DATA } from '../../data/mockData';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { fadeUp, staggerContainer } from '../../animations/variants';

export const FeaturedTopics: React.FC = () => {
  const getTopicIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-6 h-6 text-[#F59E0B]" />;
      case 'BatteryCharging':
        return <BatteryCharging className="w-6 h-6 text-[#2563EB]" />;
      case 'Users':
        return <Users className="w-6 h-6 text-sky-600" />;
      case 'Factory':
        return <Factory className="w-6 h-6 text-[#1E3A8A]" />;
      case 'Sprout':
        return <Sprout className="w-6 h-6 text-sky-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#F59E0B]" />;
      default:
        return <Zap className="w-6 h-6 text-[#F59E0B]" />;
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <Badge variant="primary" className="mb-3">
              Strategic Sector Initiatives
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              WHY Chhattisgarh NEEDS A STRONG SOLAR INDUSTRY ASSOCIATION
            </h2>
            <p className="text-slate-600 text-lg mt-3 max-w-2xl">
              Exploring core technologies, regulatory frameworks, and market drivers transforming the Chhattisgarh grid.
            </p>
          </div>
          <Link
            to="/topics"
            className="inline-flex items-center gap-2 font-bold text-[#1E3A8A] hover:text-[#2563EB] text-lg transition-colors group shrink-0"
          >
            <span>View All Resource Hubs</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 6 Grid Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {TOPICS_DATA.map((topic) => (
            <motion.div key={topic.id} variants={fadeUp}>
              <Card className="h-full flex flex-col justify-between overflow-hidden p-0 border border-slate-100 group hover:border-[#2563EB]/50">
                {/* Topic Image with Zoom effect */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
                  <img
                    src={topic.image}
                    alt={topic.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold rounded-full shadow-md">
                      {topic.category}
                    </span>
                  </div>

                  {/* Floating Icon */}
                  <div className="absolute bottom-4 right-4 p-3 bg-white rounded-2xl shadow-lg">
                    {getTopicIcon(topic.iconName)}
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#1E3A8A] transition-colors leading-snug">
                      {topic.title}
                    </h3>
                    <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                      {topic.summary}
                    </p>

                    {/* Key Facts Bullet points */}
                    <div className="mt-5 space-y-2">
                      {topic.keyFacts.map((fact, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{fact}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Read More Link Button */}
                  <div className="mt-8 pt-4 border-t border-slate-100">
                    <Link
                      to={`/topics#${topic.slug}`}
                      className="inline-flex items-center gap-2 font-bold text-sm text-[#1E3A8A] group-hover:text-[#2563EB] transition-colors"
                    >
                      <span>Explore Topic Architecture</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

