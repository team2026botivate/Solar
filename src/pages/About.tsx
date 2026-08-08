import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { LEADERSHIP_DATA } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ShieldCheck, Eye, Compass, Heart, ArrowRight, CheckCircle2, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  const coreValues = [
    {
      title: 'Sustainability',
      description: 'We promote environmentally responsible solutions that contribute to long-term economic and ecological well-being.',
    },
    {
      title: 'Integrity',
      description: 'We believe trust is built through transparency, accountability, and ethical business conduct.',
    },
    {
      title: 'Collaboration',
      description: 'Partnerships and shared knowledge create stronger businesses and a stronger industry.',
    },
    {
      title: 'Innovation',
      description: 'We encourage continuous improvement, technological advancement, and creative problem-solving.',
    },
    {
      title: 'Excellence',
      description: 'We strive for the highest standards in professional service, quality, and organizational performance.',
    },
    {
      title: 'Inclusiveness',
      description: 'We welcome participation from organizations and professionals of every size, discipline, and region.',
    },
  ];

  const purposeList = [
    'Create a unified voice for the solar and renewable energy industry.',
    'Foster collaboration between businesses, government, and academia.',
    'Encourage innovation and technology adoption.',
    'Promote sustainable and ethical business practices.',
    'Support skill development and workforce readiness.',
    'Facilitate knowledge sharing and industry networking.',
    'Strengthen the renewable energy ecosystem across Chhattisgarh.',
  ];

  const missionList = [
    'Connecting businesses across the renewable energy value chain.',
    'Promoting innovation, research, and technological advancement.',
    'Strengthening industry standards and quality practices.',
    'Organizing educational programs, workshops, and conferences.',
    'Facilitating meaningful dialogue between industry and policymakers.',
    'Encouraging entrepreneurship and startup development.',
    'Promoting sustainability and responsible business leadership.',
  ];

  return (
    <>
      <SEOHead
        title="About Chhattisgarh Solar Business Welfare Association | Empowering Chhattisgarh's Renewable Energy Community"
        description="Learn about the Chhattisgarh Solar Business Welfare Association (CGSBWA), our purpose, vision, mission, and core values driving Chhattisgarh's clean energy transition."
      />

      {/* Hero Header with Background Image (Headline & Badge Only) */}
      <section className="relative bg-slate-950 text-white min-h-[400px] lg:min-h-[460px] flex items-center py-16 lg:py-24 overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/about-us.jpeg"
            alt="CGSBWA Trade Expo & Solar Leadership"
            className="w-full h-full object-cover object-center filter brightness-105 contrast-105 saturate-110 transition-all duration-700"
          />
          {/* Dark Gradient Overlay for Maximum Image Visibility & Crisp Headline Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
        </div>

        {/* Ambient Decorative Glow */}
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-4xl space-y-6">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] text-white drop-shadow-lg">
              Empowering Chhattisgarh's{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-sky-300">
                Renewable Energy
              </span>{' '}
              Community
            </h1>
          </div>
        </div>
      </section>

      {/* Intro Description & CTA Section (Below Image) */}
      <section className="bg-slate-900 text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="text-slate-200 text-lg sm:text-xl space-y-4 leading-relaxed font-normal">
              <p>
                The <strong className="text-white font-semibold">Chhattisgarh Solar Business Welfare Association (CGSBWA)</strong> was established to bring together every stakeholder in the renewable energy value chain under one professional platform.
              </p>
              <p className="text-slate-300">
                CGSBWA works to promote ethical business practices, encourage technological advancement, facilitate industry networking, support policy dialogue, and create an environment where businesses can grow sustainably while contributing to Chhattisgarh's clean energy ambitions.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <Link to="/contact">
                <Button variant="accent" size="lg" icon={<ArrowRight className="w-5 h-5 text-slate-950" />}>
                  Connect With Us
                </Button>
              </Link>
              <a
                href="#purpose-section"
                className="inline-flex items-center text-sm font-bold text-sky-200 hover:text-amber-300 transition-colors py-3 px-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-sm"
              >
                Explore Our Mission &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose, Vision, & Mission Section */}
      <section id="purpose-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            
            {/* Our Purpose */}
            <Card className="space-y-6 p-8 border border-slate-100 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-[#1E3A8A] flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">OUR PURPOSE</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Renewable energy is not simply an alternative source of power—it is a strategic investment in the future of our economy, environment, and society.
              </p>
              <p className="text-slate-900 font-semibold text-sm">CGSBWA exists to:</p>
              <ul className="space-y-3">
                {purposeList.map((item, idx) => (
                  <li key={idx} className="flex items-start text-slate-600 text-sm leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#1E3A8A] mr-3 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Our Vision & Mission */}
            <div className="space-y-8">
              {/* Our Vision */}
              <Card className="space-y-4 p-8 border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">OUR VISION</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To become one of Chhattisgarh's most respected renewable energy industry associations by building a collaborative ecosystem that empowers businesses, promotes innovation, and accelerates the transition toward a sustainable energy future.
                </p>
              </Card>

              {/* Our Mission */}
              <Card className="space-y-4 p-8 border border-slate-100 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-[#2563EB] flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">OUR MISSION</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Our mission is to support the growth of Chhattisgarh's renewable energy sector by:
                </p>
                <ul className="space-y-3">
                  {missionList.map((item, idx) => (
                    <li key={idx} className="flex items-start text-slate-600 text-sm leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-[#2563EB] mr-3 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="primary" className="mb-3">
              WHAT GUIDES US
            </Badge>
            <h2 className="text-3xl font-extrabold text-slate-900">OUR CORE VALUES</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, idx) => (
              <Card key={idx} className="space-y-4 p-6 bg-white border border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-sky-50 text-[#1E3A8A] flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{value.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Leadership Team / Office Bearers (Continuous Marquee Transition) */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center mb-10">
          <Badge variant="primary" className="mb-2">
            EXECUTIVE COUNCIL
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Senior Leadership Team</h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">Official office bearers driving association strategy.</p>
        </div>

        {/* Marquee Track Container */}
        <div className="relative w-full overflow-hidden">
          {/* Left & Right Gradient Shadows */}
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee flex items-stretch gap-6 sm:gap-8">
            {[...LEADERSHIP_DATA, ...LEADERSHIP_DATA].map((member, idx) => (
              <div key={`${member.id}-${idx}`} className="w-[270px] sm:w-[290px] shrink-0">
                <Card hoverElevation={false} className="w-full h-full min-h-[320px] flex flex-col justify-between overflow-hidden p-0 rounded-2xl border border-slate-200/80 shadow-sm bg-white">
                  {/* Top Image Box with Fallback Person Icon */}
                  <div className="h-36 shrink-0 bg-slate-100/90 border-b border-slate-100 flex items-center justify-center text-slate-400">
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-10 h-10 stroke-[1.5]" />
                    )}
                  </div>
                  
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">{member.name}</h3>
                      <div className="text-[11px] text-[#1E3A8A] font-extrabold uppercase tracking-wide mt-0.5">{member.title}</div>
                      <p className="text-slate-600 text-xs mt-1.5 leading-relaxed">{member.bio}</p>
                    </div>
                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between mt-auto">
                      <span className="text-slate-400 font-bold text-[10px]">CGSBWA</span>
                      <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider text-right">
                        OFFICE BEARER
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Join Section */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-extrabold text-slate-900">Ready to Shape the Future of Clean Energy?</h2>
          <p className="text-slate-600 text-lg">
            Join our growing community dedicated to renewable energy excellence.
          </p>
          <Link to="/membership">
            <Button variant="accent" size="lg" icon={<ArrowRight className="w-5 h-5 text-slate-950" />}>
              Become a Member
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
};