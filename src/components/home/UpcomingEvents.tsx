import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { EVENTS_DATA } from '../../data/mockData';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { fadeUp } from '../../animations/variants';
import type { EventItem } from '../../types';

export const UpcomingEvents: React.FC = () => {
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
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <Badge variant="accent" className="mb-3 text-slate-950 font-bold">
              Conferences & Masterclasses
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Upcoming Industry Events
            </h2>
            <p className="text-slate-600 text-lg mt-3 max-w-xl">
              Connect with government leaders, institutional investors, and chief engineers at national summits and technical workshops.
            </p>
          </div>

          <Link
            to="/events"
            className="inline-flex items-center gap-2 font-bold text-[#F59E0B] hover:text-[#d97706] text-lg transition-colors group shrink-0"
          >
            <span>View Complete Calendar</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Timeline / Cards */}
        <div className="space-y-6">
          {EVENTS_DATA.map((evt) => (
            <motion.div key={evt.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Card className="p-6 sm:p-8 hover:border-slate-300 transition-all">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  {/* Left Date Box */}
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-24 bg-slate-950 text-white rounded-2xl flex flex-col items-center justify-center text-center p-2 shrink-0 shadow-soft">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                        {evt.date.split(' ')[0]}
                      </span>
                      <span className="text-2xl font-black text-[#F59E0B] mt-0.5">
                        {evt.date.split(' ')[1]?.replace(',', '')}
                      </span>
                      <span className="text-[10px] text-slate-200 uppercase font-semibold">2026</span>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-0.5 bg-slate-100 text-slate-900 text-xs font-extrabold rounded-full">
                          {evt.type}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">{evt.category}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                        {evt.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 mt-2">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#F59E0B]" />
                          {evt.time}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#F59E0B]" />
                          {evt.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Action Button */}
                  <div className="flex items-center gap-4 w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    <Button
                      variant="primary"
                      onClick={() => setSelectedEvent(evt)}
                      icon={<Calendar className="w-4 h-4" />}
                    >
                      RSVP / Pass Info
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* RSVP Modal */}
      <Modal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title ? `Reserve Seat: ${selectedEvent.title}` : 'Event RSVP'}
      >
        {rsvpSuccess ? (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-16 h-16 text-[#F59E0B] mx-auto animate-bounce" />
            <h4 className="text-2xl font-extrabold text-slate-900">Registration Confirmed!</h4>
            <p className="text-slate-600 text-sm">
              We have emailed your delegate pass and calendar sync invite to <span className="font-bold">{formData.email}</span>.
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
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-[#F59E0B] focus:outline-none text-sm"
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
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-[#F59E0B] focus:outline-none text-sm"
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
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-[#F59E0B] focus:outline-none text-sm"
              />
            </div>
            <div className="pt-2">
              <Button variant="accent" type="submit" className="w-full justify-center">
                Confirm Reservation Pass
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </section>
  );
};

