import React from "react";
import { SEOHead } from "../components/common/SEOHead";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { CheckCircle2 } from "lucide-react";

export const OurWork: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Our Work & Policy Advocacy | Chhattisgarh Solar Business Welfare Association"
        description="CGSBWA works to strengthen Chhattisgarh's solar ecosystem through renewable energy advocacy, industry collaboration, skill development, and sustainable growth initiatives."
      />

      {/* Header Banner */}
      <section className="bg-[#1E3A8A] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Badge variant="accent" className="mb-4 text-slate-950 font-bold">
            Policy Advocacy & Industry Development
          </Badge>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Driving Solar Growth Across Chhattisgarh
          </h1>

          <p className="text-sky-100 text-lg sm:text-xl mt-6 max-w-2xl leading-relaxed">
            Chhattisgarh Solar Business Welfare Association works with government agencies, industry leaders, and
            renewable energy stakeholders to strengthen policies, encourage investment, improve quality standards, and
            accelerate solar adoption across the state.
          </p>
        </div>
      </section>

      {/* Policy Pillars */}
      <section id="policy" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Section 1: Policy Advocacy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="px-3.5 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-full">
                Policy & Government Advocacy
              </span>

              <h2 className="text-3xl font-extrabold text-slate-900">
                Renewable Energy Policy & Government Collaboration
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                We collaborate with the Government of Chhattisgarh, renewable energy agencies, DISCOMs, and industry
                stakeholders to promote solar-friendly policies, improve implementation of government schemes, and
                create opportunities for clean energy investment.
              </p>

              <ul className="space-y-2 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Advocacy for state renewable energy policies
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Support for rooftop solar and incentive programs
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Industry representation in policy consultations
                </li>
              </ul>
            </div>

            <Card className="p-0 overflow-hidden shadow-soft-lg">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80"
                alt="Solar panels representing renewable energy development"
                className="w-full h-80 object-cover"
              />
            </Card>
          </div>
          {/* Section 2: Grid & Infrastructure Development */}
          <div id="grid" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Card className="p-0 overflow-hidden shadow-soft-lg lg:order-1 order-2">
              <img
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
                alt="Electricity transmission infrastructure"
                className="w-full h-80 object-cover"
              />
            </Card>

            <div className="space-y-4 lg:order-2 order-1">
              <span className="px-3.5 py-1 bg-sky-100 text-[#1E3A8A] font-bold text-xs rounded-full">
                Grid & Infrastructure Development
              </span>

              <h2 className="text-3xl font-extrabold text-slate-900">
                Strengthening Solar Infrastructure Across Chhattisgarh
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                CGSBWA supports improvements in grid connectivity, net metering, renewable energy integration, and
                infrastructure development to enable faster adoption of solar energy across residential, commercial,
                industrial, and agricultural sectors.
              </p>

              <ul className="space-y-2 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Improved net metering implementation
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Better renewable energy grid integration
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Support for decentralized solar projects
                </li>
              </ul>
            </div>
          </div>

          {/* Section 3: Solar Industry Growth */}
          <div id="industry" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="px-3.5 py-1 bg-indigo-100 text-[#2563EB] font-bold text-xs rounded-full">
                Industry Growth & Skill Development
              </span>

              <h2 className="text-3xl font-extrabold text-slate-900">Building a Strong Solar Business Ecosystem</h2>

              <p className="text-slate-600 text-base leading-relaxed">
                We promote sustainable growth of Chhattisgarh's solar industry through professional training, quality
                standards, business networking, innovation, and support for local entrepreneurs, installers, and
                renewable energy companies.
              </p>

              <ul className="space-y-2 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Technical training and workforce development
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Promotion of solar quality standards and best practices
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Networking opportunities for solar businesses
                </li>
              </ul>
            </div>

            <Card className="p-0 overflow-hidden shadow-soft-lg">
              <img
                src="https://i.pinimg.com/1200x/82/fd/43/82fd437dbfc13181852cf781e056eb56.jpg"
                alt="Solar manufacturing and renewable energy workforce"
                className="w-full h-80 object-cover"
              />
            </Card>
          </div>

          {/* Section 4: Sustainable Development */}
          <div id="sustainability" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Card className="p-0 overflow-hidden shadow-soft-lg lg:order-1 order-2">
              <img
                src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80"
                alt="Sustainable renewable energy development"
                className="w-full h-80 object-cover"
              />
            </Card>

            <div className="space-y-4 lg:order-2 order-1">
              <span className="px-3.5 py-1 bg-green-100 text-green-800 font-bold text-xs rounded-full">
                Sustainable Energy Future
              </span>

              <h2 className="text-3xl font-extrabold text-slate-900">Creating Long-Term Value for Chhattisgarh</h2>

              <p className="text-slate-600 text-base leading-relaxed">
                CGSBWA works towards a cleaner and more resilient energy future by encouraging innovation,
                collaboration, investment, and responsible renewable energy development throughout the state.
              </p>

              <ul className="space-y-2 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Supporting sustainable energy investments
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Encouraging innovation in solar technologies
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                  Strengthening collaboration across the solar ecosystem
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
