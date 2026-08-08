import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight, BookOpen } from 'lucide-react';
import { NEWS_DATA } from '../../data/mockData';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { fadeUp } from '../../animations/variants';
import type { NewsItem } from '../../types';

export const LatestNews: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalNews, setActiveModalNews] = useState<NewsItem | null>(null);

  const categories = ['All', 'Market Report', 'Press Release', 'Industry Brief', 'Policy Update'];

  const filteredNews = selectedCategory === 'All'
    ? NEWS_DATA
    : NEWS_DATA.filter((item) => item.category === selectedCategory);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <Badge variant="primary" className="mb-3">
              Press & Market Intelligence
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Latest News & Reports
            </h2>
            <p className="text-slate-600 text-lg mt-3 max-w-xl">
              Stay up-to-date with breaking legislation, market statistics, and executive announcements.
            </p>
          </div>

          <Link
            to="/news"
            className="inline-flex items-center gap-2 font-bold text-[#F59E0B] hover:text-[#d97706] text-lg transition-colors group shrink-0"
          >
            <span>View All News & Press</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#F59E0B] text-slate-950 shadow-soft'
                  : 'bg-slate-100 text-[#111827] hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((item) => (
            <motion.div key={item.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Card className="h-full flex flex-col justify-between overflow-hidden p-0 border border-slate-100 group">
<div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#F59E0B] text-slate-950 text-xs font-bold rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-slate-400 font-medium mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                        {item.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                        {item.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#F59E0B] transition-colors leading-snug line-clamp-2">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 text-sm mt-3 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => setActiveModalNews(item)}
                      className="inline-flex items-center gap-1.5 font-bold text-sm text-[#F59E0B] hover:text-[#d97706] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Read Briefing</span>
                    </button>
                    <span className="text-xs text-slate-400 font-medium">{item.author}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* News Article Modal Preview */}
      <Modal
        isOpen={!!activeModalNews}
        onClose={() => setActiveModalNews(null)}
        title={activeModalNews?.category || 'News Briefing'}
      >
        {activeModalNews && (
          <div className="space-y-6">
            <img
              src={activeModalNews.image}
              alt={activeModalNews.title}
              className="w-full h-64 object-cover rounded-2xl"
            />
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
              <span>{activeModalNews.date}</span>
              <span>•</span>
              <span>{activeModalNews.readTime}</span>
              <span>•</span>
              <span className="text-[#F59E0B]">{activeModalNews.author}</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900">{activeModalNews.title}</h3>
            <p className="text-slate-700 leading-relaxed text-base">
              {activeModalNews.summary}
            </p>
            <div className="p-4 bg-sky-50 rounded-2xl text-sky-900 text-sm font-medium border border-sky-200">
              <span className="font-bold">Official Chhattisgarh Solar Business Welfare Association Legal Disclaimer:</span> This report represents aggregated market intelligence verified by our national regulatory policy division.
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

