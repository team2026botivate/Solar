import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SEOHead } from '../components/common/SEOHead';
import { NEWS_DATA } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Calendar, Clock, BookOpen, Search } from 'lucide-react';
import { fadeUp } from '../animations/variants';
import type { NewsItem } from '../types';

export const News: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalNews, setActiveModalNews] = useState<NewsItem | null>(null);

  const categories = ['All', 'Market Report', 'Press Release', 'Industry Brief', 'Policy Update'];

  const filteredNews = NEWS_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEOHead
        title="Newsroom & Market Intelligence | Chhattisgarh Solar Business Welfare Association"
        description="Official press releases, policy statements, and quarterly solar market insight reports from Chhattisgarh Solar Business Welfare Association."
      />

      {/* Header */}
      <section className="bg-[#1E3A8A] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Badge variant="accent" className="mb-4 text-slate-950 font-bold">
            Press Desk & Intelligence
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Newsroom & Industry Reports
          </h1>
          <p className="text-sky-100 text-lg sm:text-xl mt-6 max-w-2xl leading-relaxed">
            Verified policy analysis, economic data releases, and corporate member announcements.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-10 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search news & briefings..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-[#1E3A8A]"
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1E3A8A] text-white shadow-soft'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((item) => (
              <motion.div key={item.id} variants={fadeUp} initial="hidden" animate="visible">
                <Card className="h-full flex flex-col justify-between overflow-hidden p-0 border border-slate-100 group">
                  <div className="relative h-52 overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-[#1E3A8A] text-white text-xs font-bold rounded-full">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-slate-400 font-medium mb-3">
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

                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#1E3A8A] transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => setActiveModalNews(item)}
                        className="inline-flex items-center gap-1.5 font-bold text-sm text-[#1E3A8A] hover:text-[#2563EB] transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Read Full Report</span>
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Article Modal */}
      <Modal
        isOpen={!!activeModalNews}
        onClose={() => setActiveModalNews(null)}
        title={activeModalNews?.category || 'News Release'}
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
              <span className="text-[#1E3A8A]">{activeModalNews.author}</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900">{activeModalNews.title}</h3>
            <p className="text-slate-700 leading-relaxed text-base">
              {activeModalNews.summary}
            </p>
          </div>
        )}
      </Modal>
    </>
  );
};

