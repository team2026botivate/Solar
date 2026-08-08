import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Mail, ArrowRight, ShieldCheck, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { FaTwitter, FaLinkedin, FaYoutube, FaRss } from "react-icons/fa6";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#1E3A8A] text-white pt-16 pb-12 border-t border-sky-800/40 relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Newsletter Bar */}
        <div className="bg-[#1D4ED8] rounded-3xl p-8 sm:p-10 mb-16 border border-sky-700/50 shadow-soft-lg flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-[#F59E0B] font-bold text-xs uppercase tracking-widest mb-2">
              <Mail className="w-4 h-4" />
              Stay Updated with Chhattisgarh Solar Industry News
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Subscribe to Chhattisgarh Solar Business Welfare Association Market & Policy Briefings
            </h3>
            <p className="text-sky-100 text-sm mt-2">
              Receive the latest solar policies, industry insights, government schemes, training opportunities, and upcoming events across Chhattisgarh.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full lg:w-auto flex-1 max-w-md">
            {subscribed ? (
              <div className="bg-sky-800/60 border border-sky-400 text-sky-100 px-6 py-4 rounded-2xl flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#F59E0B] shrink-0" />
                <span>Thank you! You are now subscribed to executive updates.</span>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter executive email address..."
                  required
                  aria-label="Email for newsletter subscription"
                  className="px-5 py-4 bg-white/10 text-white placeholder-emerald-200/60 rounded-2xl border border-sky-600 focus:outline-none focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B] flex-1 text-sm"
                />
                <button
                  type="submit"
                  className="px-6 py-4 bg-[#F59E0B] hover:bg-[#d99f00] text-slate-950 font-bold rounded-2xl transition-all shadow-gold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Four Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-sky-800/60">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#F59E0B] flex items-center justify-center text-slate-950 font-black shadow-gold">
                <Sun className="w-6 h-6 fill-current" />
              </div>
              <span className="font-black text-2xl tracking-tight text-white">
                Chhattisgarh Solar Business Welfare Association
              </span>
            </div>
            <p className="text-sky-100 text-sm leading-relaxed">
              CGSBWA is committed to strengthening Chhattisgarh's renewable energy ecosystem by fostering collaboration,
              encouraging innovation, promoting quality standards, supporting professional growth, and advancing
              sustainable development. Through collective action and shared expertise, we aim to create lasting value
              for our members while contributing to a cleaner, more resilient energy future.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-xl bg-sky-900/60 hover:bg-[#F59E0B] hover:text-slate-950 flex items-center justify-center transition-colors text-sky-200"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-sky-900/60 hover:bg-[#F59E0B] hover:text-slate-950 flex items-center justify-center transition-colors text-sky-200"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-xl bg-sky-900/60 hover:bg-[#F59E0B] hover:text-slate-950 flex items-center justify-center transition-colors text-sky-200"
              >
                <FaYoutube className="w-4 h-4" />
              </a>
              <a
                href="/public/sitemap.xml"
                aria-label="RSS Feed"
                className="w-10 h-10 rounded-xl bg-sky-900/60 hover:bg-[#F59E0B] hover:text-slate-950 flex items-center justify-center transition-colors text-sky-200"
              >
                <FaRss className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Advocacy & Policy */}
          <ul className="space-y-2.5 text-sm text-sky-100">
            <li>
              <Link to="/our-work#policy" className="hover:text-[#F59E0B] transition-colors">
                Chhattisgarh Renewable Energy Policy
              </Link>
            </li>
            <li>
              <Link to="/our-work#rooftop" className="hover:text-[#F59E0B] transition-colors">
                Rooftop Solar Promotion
              </Link>
            </li>
            <li>
              <Link to="/our-work#net-metering" className="hover:text-[#F59E0B] transition-colors">
                Net Metering & Open Access
              </Link>
            </li>
            <li>
              <Link to="/our-work#quality" className="hover:text-[#F59E0B] transition-colors">
                Quality Standards & Certification
              </Link>
            </li>
            <li>
              <Link to="/our-work#skill-development" className="hover:text-[#F59E0B] transition-colors">
                Solar Skill Development Programs
              </Link>
            </li>
          </ul>

          {/* Column 3: Resources & Events */}
          <ul className="space-y-2.5 text-sm text-sky-100">
            <li>
              <Link to="/reports" className="hover:text-[#F59E0B] transition-colors">
                Chhattisgarh Solar Market Reports
              </Link>
            </li>
            <li>
              <Link to="/events" className="hover:text-[#F59E0B] transition-colors">
                Solar Business Conferences
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-[#F59E0B] transition-colors">
                Industry News & Policy Updates
              </Link>
            </li>
            <li>
              <Link to="/training" className="hover:text-[#F59E0B] transition-colors">
                Training & Certification Workshops
              </Link>
            </li>
            <li>
              <Link to="/resources" className="hover:text-[#F59E0B] transition-colors">
                Solar Installation Guidelines
              </Link>
            </li>
          </ul>

          {/* Column 4: Contact & Headquarters */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              National Headquarters
            </h4>
            <div className="space-y-3 text-sm text-sky-100">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-1" />
                <span>Block A, Saddu, Raipur, Chhattisgarh</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>+91 62607647XX</span>
              </div>
              <div className="pt-2">
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB] hover:bg-sky-600 text-white font-bold rounded-xl text-xs transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                  Corporate Membership Portal
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-sky-200/80 gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <span>
              &copy; {new Date().getFullYear()} Chhattisgarh Solar Business Welfare Association Inc. All rights
              reserved.
            </span>
            <span className="hidden md:inline">•</span>
            <a
              href="https://www.botivate.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Powered by Botivate
            </a>
            <span className="hidden md:inline">•</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              WCAG AA Accessibility Statement
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
