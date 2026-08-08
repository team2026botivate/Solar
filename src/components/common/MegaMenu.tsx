import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sun, Zap, Shield, FileText } from 'lucide-react';
import type { NavItem } from '../../types';

export interface MegaMenuProps {
  item: NavItem;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ item, onClose }) => {
  if (!item.children) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[720px] bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-slate-100/80 z-50 overflow-hidden"
      onMouseLeave={onClose}
    >
      <div className="grid grid-cols-2 gap-4">
        {item.children.map((child, idx) => (
          <Link
            key={idx}
            to={child.href}
            onClick={onClose}
            className="group p-4 rounded-2xl hover:bg-sky-50/70 transition-all duration-200 border border-transparent hover:border-sky-200/50 flex items-start gap-3"
          >
            <div className="p-2.5 bg-sky-100/60 rounded-xl text-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors duration-200 shrink-0">
              {idx % 4 === 0 && <Sun className="w-5 h-5" />}
              {idx % 4 === 1 && <Zap className="w-5 h-5" />}
              {idx % 4 === 2 && <Shield className="w-5 h-5" />}
              {idx % 4 === 3 && <FileText className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-slate-900 group-hover:text-[#1E3A8A] transition-colors">
                {child.title}
                <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#2563EB]" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{child.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 px-2">
        <span className="flex items-center gap-1 font-medium text-sky-800">
          <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
          Live Policy & Market Intelligence Network
        </span>
        <Link to={item.href} onClick={onClose} className="text-[#1E3A8A] font-bold hover:underline">
          View All {item.label} &rarr;
        </Link>
      </div>
    </motion.div>
  );
};

