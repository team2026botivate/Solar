import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, ChevronDown, Sun } from 'lucide-react';
import { NAV_ITEMS } from '../../data/mockData';
import { Button } from '../ui/Button';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          {/* Drawer Content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white shadow-2xl z-10 flex flex-col overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-[#1E3A8A] text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F59E0B] flex items-center justify-center text-slate-950 shadow-gold font-black">
                  <Sun className="w-5 h-5 fill-slate-950" />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-white">Chhattisgarh Solar Business Welfare Association</span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close Mobile Navigation"
                className="p-2 text-slate-200 hover:text-white rounded-xl hover:bg-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {NAV_ITEMS.map((item, idx) => (
                <div key={idx} className="border-b border-slate-100 pb-3">
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => toggleExpand(idx)}
                        className="w-full flex items-center justify-between text-left font-bold text-slate-800 text-lg py-2"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-400 transition-transform ${
                            expandedIndex === idx ? 'rotate-180 text-[#1E3A8A]' : ''
                          }`}
                        />
                      </button>

                      {expandedIndex === idx && (
                        <div className="pl-4 mt-2 space-y-2.5 border-l-2 border-sky-500/40">
                          {item.children.map((child, cIdx) => (
                            <Link
                              key={cIdx}
                              to={child.href}
                              onClick={onClose}
                              className="block text-sm text-slate-600 hover:text-[#1E3A8A] py-1 transition-colors"
                            >
                              <div className="font-semibold text-slate-800">{child.title}</div>
                              <div className="text-xs text-slate-400 line-clamp-1">{child.description}</div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={onClose}
                      className="block font-bold text-slate-800 text-lg py-2 hover:text-[#1E3A8A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Drawer Footer */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-3">
              <Link to="/membership" onClick={onClose} className="block">
                <Button variant="accent" className="w-full justify-center">
                  Join Alliance Today
                </Button>
              </Link>
              <Link to="/contact" onClick={onClose} className="block">
                <Button variant="outline" className="w-full justify-center">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

