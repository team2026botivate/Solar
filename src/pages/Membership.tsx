import React, { useState } from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { CheckCircle2, Calculator } from 'lucide-react';

export const Membership: React.FC = () => {
  const [revenue, setRevenue] = useState(50*95); // Millions ₹
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applied, setApplied] = useState(false);

  // Simple ROI estimation calculator logic
  const estimatedTaxSavings = Math.round(revenue * 0.045 * 10) / 10;
  const estimatedDues = Math.min(Math.max(Math.round(revenue * 120), 2500), 45000);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
    setTimeout(() => {
      setApplied(false);
      setIsApplyModalOpen(false);
    }, 2500);
  };

  return (
    <>
      <SEOHead
        title="Corporate Membership | Chhattisgarh Solar Business Welfare Association Clean Energy Alliance"
        description="Join over 1,000 corporate clean energy developers, manufacturers, and utility partners shaping national clean energy policy."
      />

      {/* Header */}
      <section className="bg-[#1E3A8A] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Badge variant="accent" className="mb-4 text-slate-950 font-bold">
            WHY JOIN CGSBWA
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Membership connects you to growing renewable energy community.
          </h1>
          <p className="text-sky-100 text-lg sm:text-xl mt-6 max-w-2xl leading-relaxed">
            Chhattisgarh Solar Business Welfare Association corporate membership extends full advocacy, proprietary research, and networking benefits to all employees across your global organization.
          </p>
        </div>
      </section>

      {/* Interactive Dues & Impact Calculator */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-white p-8 sm:p-12 shadow-soft-lg border border-slate-200">
            <div className="flex items-center gap-3 text-[#1E3A8A] font-extrabold text-sm uppercase tracking-wider mb-2">
              <Calculator className="w-5 h-5 text-[#F59E0B]" />
              Membership Value & ROI Estimator
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Calculate Your Strategic Alliance ROI</h2>
            
            <div className="mt-8 space-y-6">
              <div>
                <div className="flex justify-between items-center text-sm font-bold text-slate-700 mb-2">
                  <span>Annual Clean Energy Revenue (INR):</span>
                  <span className="text-[#1E3A8A] text-xl font-black"> ₹{revenue} Million</span>
                </div>
                <input type="range" min="5" max="1000" step="5" value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1E3A8A]"/>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                <div className="p-4 bg-sky-50 rounded-2xl border border-sky-200">
                  <div className="text-xs font-bold uppercase text-slate-500">Est. Policy Tax Equity Value</div>
                  <div className="text-3xl font-black text-[#1E3A8A] mt-1"> ₹{estimatedTaxSavings}M+</div>
                  <div className="text-[11px] text-slate-500 mt-1">From ITC/PTC Direct Pay advocacy savings.</div>
                </div>

                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200">
                  <div className="text-xs font-bold uppercase text-slate-500">Estimated Annual Dues Tier</div>
                  <div className="text-3xl font-black text-amber-900 mt-1"> ₹{estimatedDues.toLocaleString()}</div>
                  <div className="text-[11px] text-slate-500 mt-1">Covers all organization employees nationwide.</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Membership Tiers Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Select Your Membership Level</h2>
            <p className="text-slate-600 mt-2">Tailored corporate benefits designed for companies of every scale.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tier 1 */}
            <Card className="flex flex-col justify-between p-8 border border-slate-200">
              <div>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full">Associate Tier</span>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-4">Regional Developer</h3>
                <div className="text-3xl font-black text-[#1E3A8A] my-2"> ₹2,500 <span className="text-xs font-normal text-slate-500">/ year</span></div>
                <p className="text-slate-600 text-xs leading-relaxed">Ideal for regional installers, community solar firms, and clean tech startups.</p>
                <ul className="mt-6 space-y-3 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> Access to Market Insight Briefings
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> Member discounts on Expo tickets
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> Corporate directory listing
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-4">
                <Button variant="outline" onClick={() => setIsApplyModalOpen(true)} className="w-full justify-center">
                  Apply for Associate
                </Button>
              </div>
            </Card>

            {/* Tier 2: Featured */}
            <Card className="flex flex-col justify-between p-8 border-2 border-[#1E3A8A] shadow-soft-lg relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-slate-950 px-4 py-0.5 rounded-full text-xs font-extrabold shadow-gold uppercase tracking-wider">
                Most Popular
              </div>
              <div>
                <span className="px-3 py-1 bg-sky-100 text-[#1E3A8A] text-xs font-bold rounded-full">Gigawatt Tier</span>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-4">Corporate Leader</h3>
                <div className="text-3xl font-black text-[#1E3A8A] my-2"> ₹{1250*90} <span className="text-xs font-normal text-slate-500">/ year</span></div>
                <p className="text-slate-600 text-xs leading-relaxed">For mid-to-large IPPs, battery storage manufacturers, and EPC contractors.</p>
                <ul className="mt-6 space-y-3 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> Working Group voting rights
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> Direct regulatory policy counsel
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> Full dataset download access
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-4">
                <Button variant="accent" onClick={() => setIsApplyModalOpen(true)} className="w-full justify-center">
                  Apply for Gigawatt Tier
                </Button>
              </div>
            </Card>

            {/* Tier 3 */}
            <Card className="flex flex-col justify-between p-8 border border-slate-200">
              <div>
                <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full">Board Tier</span>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-4">Executive Governor</h3>
                <div className="text-3xl font-black text-[#1E3A8A] my-2">₹{4500*90} <span className="text-xs font-normal text-slate-500">/ year</span></div>
                <p className="text-slate-600 text-xs leading-relaxed">Reserved for utility-scale leaders, major OEMs, and global infrastructure funds.</p>
                <ul className="mt-6 space-y-3 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> Seat on Chhattisgarh Solar Business Welfare Association Board of Directors
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> 1-on-1 Congressional lobbying support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> VIP Keynote Expo speaking slots
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-4">
                <Button variant="primary" onClick={() => setIsApplyModalOpen(true)} className="w-full justify-center">
                  Contact Board Relations
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      <Modal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} title="Corporate Membership Inquiry">
        {applied ? (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-16 h-16 text-[#2563EB] mx-auto animate-bounce" />
            <h4 className="text-2xl font-extrabold text-slate-900">Application Submitted!</h4>
            <p className="text-slate-600 text-sm">
              Our Membership Relations Officer will reach out within 24 business hours to complete your corporate onboarding.
            </p>
          </div>
        ) : (
          <form onSubmit={handleApply} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company Legal Name</label>
              <input type="text" required placeholder="Apex Clean Energy Inc." className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A]" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Executive Sponsor Name</label>
              <input type="text" required placeholder="Victoria Vance" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A]" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Corporate Email Address</label>
              <input type="email" required placeholder="v.vance@apexclean.com" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A]" />
            </div>
            <div className="pt-2">
              <Button variant="accent" type="submit" className="w-full justify-center">
                Submit Membership Application
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
};

