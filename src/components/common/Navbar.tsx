import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, ChevronDown, Menu, } from 'lucide-react';
import { NAV_ITEMS } from '../../data/mockData';
import { MegaMenu } from './MegaMenu';
import { MobileDrawer } from './MobileDrawer';


export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mega menu on route change
  useEffect(() => {
    setActiveMegaMenu(null);
  }, [location]);

  return (
    <>
      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#F59E0B] focus:text-slate-950 focus:font-bold focus:rounded-lg"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-soft py-3 border-b border-slate-200/60'
            : 'bg-gradient-to-b from-slate-950/70 via-slate-900/30 to-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group focus-visible:outline-none">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                isScrolled ? 'bg-[#1E3A8A] text-white shadow-soft' : 'bg-[#F59E0B] text-slate-950 shadow-gold'
              }`}
            >
              <Sun className="w-6 h-6 fill-current" />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-black text-xl tracking-tight leading-none ${
                  isScrolled ? 'text-[#1E3A8A]' : 'text-white'
                }`}
              >
                Chhattisgarh Solar Business Welfare Association
              </span>
              <span
                className={`text-[10px] uppercase font-bold tracking-widest leading-tight ${
                  isScrolled ? 'text-slate-500' : 'text-sky-300'
                }`}
              >
                Clean Energy Alliance
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="relative"
                onMouseEnter={() => item.children && setActiveMegaMenu(item.label)}
              >
                <Link
                  to={item.href}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                    isScrolled
                      ? 'text-slate-700 hover:text-[#1E3A8A] hover:bg-sky-50/60'
                      : 'text-slate-100 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.children && <ChevronDown className="w-4 h-4 opacity-70" />}
                </Link>

                {item.children && activeMegaMenu === item.label && (
                  <MegaMenu item={item} onClose={() => setActiveMegaMenu(null)} />
                )}
              </div>
            ))}
          </nav>

          

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Menu"
              className={`p-2.5 rounded-xl transition-colors ${
                isScrolled ? 'bg-slate-100 text-slate-800' : 'bg-white/15 text-white backdrop-blur-md'
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Component */}
      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

