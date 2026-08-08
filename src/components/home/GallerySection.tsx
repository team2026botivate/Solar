import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { X, ChevronLeft, ChevronRight, Maximize2, Play, ChevronDown, ChevronUp } from 'lucide-react';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Trade Expos' | 'Conventions & Summits' | 'Delegation & Awards';
  type: 'image' | 'video';
  url: string;
  date: string;
  location: string;
}

const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-vid-1',
    title: 'Official CGSBWA Expo & Trade Alliance Video Highlight',
    category: 'Trade Expos',
    type: 'video',
    url: '/images/gallery/gallery-video-1.mp4',
    date: '2026',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-1',
    title: 'The Hitavada Press Feature — CGSBWA Congratulates CREDA for National Award as Best Performing State Nodal Agency',
    category: 'Delegation & Awards',
    type: 'image',
    url: '/images/gallery/gallery-img-1.jpg',
    date: '2022',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-2',
    title: 'Hon\'ble Chief Minister Shri Vishnu Deo Sai Inaugurating CGSBWA Solar Expo with Office Bearers',
    category: 'Trade Expos',
    type: 'image',
    url: '/images/gallery/gallery-img-2.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-3',
    title: 'CGSBWA Delegation Presenting Official Expo Souvenir Mementos to Chief Minister Shri Vishnu Deo Sai',
    category: 'Delegation & Awards',
    type: 'image',
    url: '/images/gallery/gallery-img-3.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-4',
    title: 'Dainik Bhaskar Bilaspur Press Feature — Celebrating 10 Years of Renewable Energy Growth',
    category: 'Conventions & Summits',
    type: 'image',
    url: '/images/gallery/gallery-img-4.jpg',
    date: '2024',
    location: 'Bilaspur, Chhattisgarh',
  },
  {
    id: 'gal-img-5',
    title: 'Dainik Bhaskar State Feature — Solar Ki Guarantee Clean Energy Initiative',
    category: 'Trade Expos',
    type: 'image',
    url: '/images/gallery/gallery-img-5.jpg',
    date: '2023',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-6',
    title: 'CGSBWA Executive Delegation Meeting with Hon\'ble Chief Minister Shri Vishnu Deo Sai in Secretariat',
    category: 'Delegation & Awards',
    type: 'image',
    url: '/images/gallery/gallery-img-6.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-7',
    title: 'Dainik Bhaskar Raipur Feature — Raipur & Durg Division Solar Growth Milestone',
    category: 'Conventions & Summits',
    type: 'image',
    url: '/images/gallery/gallery-img-7.jpg',
    date: '2024',
    location: 'Raipur & Durg',
  },
  {
    id: 'gal-img-8',
    title: 'Dainik Bhaskar Koriya Feature — Sarguja Division Renewable Energy Expansion',
    category: 'Conventions & Summits',
    type: 'image',
    url: '/images/gallery/gallery-img-8.jpg',
    date: '2024',
    location: 'Koriya, Chhattisgarh',
  },
  {
    id: 'gal-img-9',
    title: 'Dainik Bhaskar Sarguja Feature — Nawa Bihan Nawa Savera Clean Energy Vision',
    category: 'Trade Expos',
    type: 'image',
    url: '/images/gallery/gallery-img-9.jpg',
    date: '2024',
    location: 'Sarguja, Chhattisgarh',
  },
  {
    id: 'gal-img-10',
    title: 'Dainik Bhaskar Raipur — Special Feature Congratulating Hon\'ble Chief Minister Shri Vishnu Deo Sai',
    category: 'Delegation & Awards',
    type: 'image',
    url: '/images/gallery/gallery-img-10.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-11',
    title: 'Dainik Bhaskar Print Edition — Solar Ki Guarantee Clean Power Policy Launch',
    category: 'Trade Expos',
    type: 'image',
    url: '/images/gallery/gallery-img-11.jpg',
    date: '2023',
    location: 'Bhilai-Raipur',
  },
  {
    id: 'gal-img-12',
    title: 'Dainik Bhaskar Bilaspur — Naya Varsh Nayi Urja Solar Development Vision',
    category: 'Conventions & Summits',
    type: 'image',
    url: '/images/gallery/gallery-img-12.jpg',
    date: '2024',
    location: 'Bilaspur, Chhattisgarh',
  },
  {
    id: 'gal-img-13',
    title: 'Traditional Tula Daan Honor & Floral Welcome Ceremony for Chief Minister Shri Vishnu Deo Sai',
    category: 'Delegation & Awards',
    type: 'image',
    url: '/images/gallery/gallery-img-13.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-14',
    title: 'Dainik Bhaskar Bastar Feature — Bastar Division Forest & Climate Change Solar Push',
    category: 'Conventions & Summits',
    type: 'image',
    url: '/images/gallery/gallery-img-14.jpg',
    date: '2024',
    location: 'Bastar, Chhattisgarh',
  },
  {
    id: 'gal-img-15',
    title: 'CGSBWA Executive Office Bearers Honoring Governor of Chhattisgarh Shri Ramesh Bais with Memento',
    category: 'Delegation & Awards',
    type: 'image',
    url: '/images/gallery/gallery-img-15.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-16',
    title: 'Dainik Bhaskar Raipur Edition — Clean Energy Policy Framework Announcement',
    category: 'Trade Expos',
    type: 'image',
    url: '/images/gallery/gallery-img-16.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-17',
    title: 'Prabhu Shri Ramlala Pran Pratishtha Samaroh Mahabhog Event Poster',
    category: 'Conventions & Summits',
    type: 'image',
    url: '/images/gallery/gallery-img-17.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-18',
    title: 'Dainik Bhaskar Bastar Print — Naya Varsh Nayi Urja Solar Development Blueprint',
    category: 'Conventions & Summits',
    type: 'image',
    url: '/images/gallery/gallery-img-18.jpg',
    date: '2024',
    location: 'Bastar, Chhattisgarh',
  },
  {
    id: 'gal-img-19',
    title: 'CGSBWA Executive Leaders Shri Vivek Adil & Shri Jaykishan Bajaj at Chhattisgarh Chamber of Commerce 64th Annual Convention',
    category: 'Delegation & Awards',
    type: 'image',
    url: '/images/gallery/gallery-img-19.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
  {
    id: 'gal-img-20',
    title: 'CGSBWA Delegation Meeting with Solar Industry Executives & Industrial Partners',
    category: 'Delegation & Awards',
    type: 'image',
    url: '/images/gallery/gallery-img-20.jpg',
    date: '2024',
    location: 'Raipur, Chhattisgarh',
  },
];

export const GallerySection: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);

  // Show 8 items (2 rows of 4 columns) initially, or all when expanded
  const displayedItems = isExpanded ? GALLERY_DATA : GALLERY_DATA.slice(0, 8);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeModalIndex !== null) {
      setActiveModalIndex((prev) => (prev === 0 ? displayedItems.length - 1 : (prev as number) - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeModalIndex !== null) {
      setActiveModalIndex((prev) => (prev === displayedItems.length - 1 ? 0 : (prev as number) + 1));
    }
  };

  return (
    <section id="gallery" className="py-20 bg-white border-t border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <Badge variant="primary" className="mb-1">
            MEDIA GALLERY
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Event & Trade Exhibition Highlights
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Photos and video highlights from CGSBWA trade expos, government delegations, solar summits, and member welfare conventions across Chhattisgarh.
          </p>
        </div>

        {/* Clean Image & Video Grid (2 Rows / 8 Items Initially) */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {displayedItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                onClick={() => setActiveModalIndex(index)}
                className="group cursor-pointer"
              >
                <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-sky-300 h-full flex flex-col justify-between">
                  {/* Clean Media Box - Full Uncut Image Display */}
                  <div className="h-60 sm:h-64 overflow-hidden relative bg-slate-50/90 border-b border-slate-100 flex items-center justify-center shrink-0 p-2">
                    {item.type === 'video' ? (
                      <>
                        <video
                          src={item.url}
                          muted
                          loop
                          autoPlay
                          playsInline
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold flex items-center gap-1 shadow-md z-10">
                          <Play className="w-3 h-3 fill-slate-950" />
                          <span>VIDEO</span>
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    )}
                    
                    {/* Hover Zoom / Play Overlay */}
                    <div className="absolute inset-0 bg-slate-950/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        {item.type === 'video' ? (
                          <Play className="w-5 h-5 text-[#1E3A8A] fill-[#1E3A8A] ml-0.5" />
                        ) : (
                          <Maximize2 className="w-5 h-5 text-[#1E3A8A]" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Title Below Media */}
                  <div className="p-4 bg-white border-t border-slate-100 flex-1 flex flex-col justify-center">
                    <h3 className="text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-[#1E3A8A] transition-colors line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More / Show Less Toggle Button */}
        <div className="mt-8 text-center">
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            variant="outline"
            size="sm"
            className="rounded-full px-5 py-2 text-xs font-bold text-slate-700 border-slate-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A] hover:bg-slate-50 transition-all inline-flex items-center gap-1.5 shadow-sm"
          >
            <span>{isExpanded ? 'Show Less' : `View More (${GALLERY_DATA.length - 8} more)`}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </Button>
        </div>
      </div>

      {/* Simplified Lightbox Modal */}
      <AnimatePresence>
        {activeModalIndex !== null && displayedItems[activeModalIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-between py-6 px-4 sm:px-8"
          >
            {/* Top Bar: Counter & Floating Close Button */}
            <div className="w-full max-w-7xl flex items-center justify-between z-50">
              <span className="text-xs font-bold tracking-widest text-slate-300 bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md border border-white/10">
                {activeModalIndex + 1} / {displayedItems.length}
              </span>

              <button
                onClick={() => setActiveModalIndex(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors backdrop-blur-md border border-white/15"
                title="Close Viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Center Media (Borderless & Focused) */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-4 overflow-hidden"
            >
              {displayedItems[activeModalIndex].type === 'video' ? (
                <video
                  src={displayedItems[activeModalIndex].url}
                  controls
                  autoPlay
                  className="max-h-[75vh] max-w-[90vw] rounded-2xl shadow-2xl border border-white/10"
                />
              ) : (
                <img
                  src={displayedItems[activeModalIndex].url}
                  alt={displayedItems[activeModalIndex].title}
                  className="max-h-[75vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl border border-white/10"
                />
              )}

              {/* Left Nav Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-amber-400 text-white hover:text-slate-950 flex items-center justify-center transition-all backdrop-blur-md border border-white/15 shadow-2xl"
                title="Previous Media"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Right Nav Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-amber-400 text-white hover:text-slate-950 flex items-center justify-center transition-all backdrop-blur-md border border-white/15 shadow-2xl"
                title="Next Media"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Minimal Caption */}
            <div onClick={(e) => e.stopPropagation()} className="max-w-2xl text-center z-50 px-4">
              <p className="text-sm sm:text-base font-semibold text-slate-200 leading-snug">
                {displayedItems[activeModalIndex].title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
