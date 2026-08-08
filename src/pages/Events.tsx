import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SEOHead } from '../components/common/SEOHead';
import { EVENTS_DATA } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Calendar, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { fadeUp } from '../animations/variants';
import type { EventItem } from '../types';

export const Events: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });

  const handleRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email) {
      setRsvpSuccess(true);
      setTimeout(() => {
        setRsvpSuccess(false);
        setSelectedEvent(null);
        setFormData({ name: '', email: '', company: '' });
      }, 2500);
    }
  };

  return (
    <>
      <SEOHead
        title="Events & Education Calendar | Chhattisgarh Solar Business Welfare Association"
        description="Join national solar summits, FERC transmission webinars, and regional clean energy forums hosted by Chhattisgarh Solar Business Welfare Association."
      />

      {/* Header */}
      <section className="bg-[#1E3A8A] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Badge variant="accent" className="mb-4 text-slate-950 font-bold">
            Conferences & Education
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Industry Events & Policy Webinars
          </h1>
          <p className="text-sky-100 text-lg sm:text-xl mt-6 max-w-2xl leading-relaxed">
            Gather with 20,000+ clean energy executives, financiers, and technical innovators at Chhattisgarh Solar Business Welfare Association’s flagship conferences and workshops.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {EVENTS_DATA.map((evt) => (
            <motion.div key={evt.id} variants={fadeUp} initial="hidden" animate="visible">
              <Card className="p-8 hover:border-[#1E3A8A]/50 transition-all shadow-soft">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Date Column */}
                  <div className="lg:col-span-3 flex lg:flex-col items-center justify-center bg-sky-50 rounded-2xl p-6 text-center border border-sky-100">
                    <span className="text-xs font-bold uppercase text-[#1E3A8A] tracking-widest">
                      {evt.date.split(' ')[0]}
                    </span>
                    <span className="text-4xl font-black text-[#F59E0B] my-1">
                      {evt.date.split(' ')[1]?.replace(',', '')}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">2026</span>
                  </div>

                  {/* Details Column */}
                  <div className="lg:col-span-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-[#1E3A8A] text-white text-xs font-bold rounded-full">
                        {evt.type}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">{evt.category}</span>
                    </div>

                    <h2 className="text-2xl font-extrabold text-slate-900 leading-snug">{evt.title}</h2>
                    <p className="text-slate-600 text-sm leading-relaxed">{evt.description}</p>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-2">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#2563EB]" />
                        {evt.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#F59E0B]" />
                        {evt.location}
                      </span>
                    </div>
                  </div>

                  {/* Button Column */}
                  <div className="lg:col-span-3 flex flex-col justify-center items-stretch gap-3 border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-100">
                    <Button
                      variant="accent"
                      onClick={() => setSelectedEvent(evt)}
                      icon={<Calendar className="w-4 h-4 text-slate-950" />}
                    >
                      Reserve Delegate Pass
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* RSVP Modal */}
      <Modal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title ? `Reserve Pass: ${selectedEvent.title}` : 'Event RSVP'}
      >
        {rsvpSuccess ? (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-16 h-16 text-[#2563EB] mx-auto animate-bounce" />
            <h4 className="text-2xl font-extrabold text-slate-900">Delegate Pass Confirmed!</h4>
            <p className="text-slate-600 text-sm">
              Sent confirmation to <span className="font-bold">{formData.email}</span>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleRSVP} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Jane Doe"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Corporate Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="j.doe@company.com"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Organization / Title</label>
              <input
                type="text"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Apex Clean Energy Inc."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A]"
              />
            </div>
            <div className="pt-2">
              <Button variant="accent" type="submit" className="w-full justify-center">
                Confirm Registration Pass
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
};

