import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SEOHead } from '../components/common/SEOHead';
import { TOPICS_DATA } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Search, CheckCircle2, ArrowRight } from 'lucide-react';
import { fadeUp } from '../animations/variants';

export const Topics: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Infrastructure', 'Technology', 'Access & Equity', 'Economy', 'Sustainability', 'Policy'];

  const filteredTopics = TOPICS_DATA.filter((topic) => {
    const matchesCategory = selectedCategory === 'All' || topic.category === selectedCategory;
    const matchesSearch =
      topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEOHead
        title="Resource Topics & Clean Energy Hubs | Chhattisgarh Solar Business Welfare Association"
        description="Explore technical and regulatory hubs on utility solar, battery energy storage, agrivoltaics, and community power."
      />

      {/* Header */}
      <section className="bg-[#1E3A8A] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Badge variant="accent" className="mb-4 text-slate-950 font-bold">
            Industry Resource Knowledge Hub
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Clean Energy Technical & Policy Topics
          </h1>
          <p className="text-sky-100 text-lg sm:text-xl mt-6 max-w-2xl leading-relaxed">
            In-depth technical guides, economic analysis, and regulatory policy blueprints across every sector of the clean power economy.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="py-12 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search topics, storage, agrivoltaics..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 shadow-sm"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1E3A8A] text-white shadow-soft'
                      : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredTopics.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-500 font-medium">No resource topics found matching "{searchTerm}".</p>
              <Button variant="ghost" onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="mt-4">
                Reset Search Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTopics.map((topic) => (
                <motion.div key={topic.id} variants={fadeUp} initial="hidden" animate="visible">
                  <Card className="h-full flex flex-col justify-between overflow-hidden p-0 border border-slate-100 group">
                    <div className="relative h-48 overflow-hidden bg-slate-900">
                      <img
                        src={topic.image}
                        alt={topic.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 text-slate-900 text-xs font-bold rounded-full shadow">
                          {topic.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#1E3A8A] transition-colors">
                          {topic.title}
                        </h3>
                        <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                          {topic.summary}
                        </p>

                        <div className="mt-4 space-y-1.5">
                          {topic.keyFacts.map((fact, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                              <span>{fact}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100">
                        <button className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] group-hover:text-[#2563EB] transition-colors cursor-pointer">
                          <span>Download Technical Whitepaper</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

