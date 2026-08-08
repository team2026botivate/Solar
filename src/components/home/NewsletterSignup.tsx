import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';

export const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [preferences, setPreferences] = useState<string[]>(['Policy', 'Market Intelligence']);
  const [submitted, setSubmitted] = useState(false);

  const togglePreference = (pref: string) => {
    setPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-14 text-slate-950 shadow-soft-lg relative overflow-hidden">
          {/* Background Decorative Element */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F59E0B]/10 text-[#92400e] text-xs font-extrabold uppercase tracking-widest backdrop-blur-md">
              <Mail className="w-4 h-4" />
              Executive Intelligence Digest
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Get Policy Alerts & Market Data Before Anyone Else
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Join 45,000+ clean energy executives, investors, and policymakers receiving our curated briefs every Monday morning.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-100 border border-slate-200 p-6 rounded-2xl flex items-center gap-4 text-slate-900"
              >
                <CheckCircle2 className="w-8 h-8 text-[#F59E0B] shrink-0" />
                <div>
                  <h4 className="font-bold text-lg text-slate-950">Subscription Active</h4>
                  <p className="text-sm">We sent a verification link to <span className="font-bold">{email}</span>.</p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Topic Preference Checkboxes */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Select Your Topic Preferences:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Federal Policy', 'Market Intelligence', 'Grid Interconnection', 'Storage & Battery', 'Agrivoltaics'].map((pref) => (
                      <button
                        type="button"
                        key={pref}
                        onClick={() => togglePreference(pref)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          preferences.includes(pref)
                            ? 'bg-[#F59E0B] text-slate-950 font-extrabold shadow-gold'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {preferences.includes(pref) ? '✓ ' : '+ '}{pref}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input + Button */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your corporate email address..."
                    className="px-5 py-4 bg-white text-slate-900 placeholder-slate-400 rounded-2xl border border-slate-200 focus:outline-none focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B] flex-1 text-sm sm:text-base"
                  />
                  <Button variant="accent" size="lg" type="submit" className="shrink-0">
                    Subscribe Now
                  </Button>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                  <span>Zero spam. Unsubscribe anytime with 1-click. Compliant with GDPR & CAN-SPAM.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

