import React, { useState } from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Media', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <>
      <SEOHead
        title="Contact Chhattisgarh Solar Business Welfare Association | Media Desk & Headquarters"
        description="Get in touch with Chhattisgarh Solar Business Welfare Association press officers, regulatory counsel, and membership relations teams."
      />

      {/* Header */}
      <section className="bg-[#1E3A8A] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Badge variant="accent" className="mb-4 text-slate-950 font-bold">
            Connect With Our Team
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            National Headquarters & Media Desk
          </h1>
          <p className="text-sky-100 text-lg sm:text-xl mt-6 max-w-2xl leading-relaxed">
            Have a media inquiry, regulatory question, or policy research request? Our Washington D.C. headquarters staff is here to help.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <Card className="p-8 bg-slate-50 border border-slate-200">
                <h3 className="text-2xl font-extrabold text-slate-900 mb-6">Department Contacts</h3>
                
                <div className="space-y-6 text-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-sky-100 text-[#1E3A8A] rounded-xl shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">Media & Press Enquiries</div>
                      <div className="text-slate-600">press@Chhattisgarh Solar Business Welfare Association.org</div>
                      <div className="text-xs text-slate-400 mt-0.5">24/7 Rapid response for journalists</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-amber-100 text-amber-900 rounded-xl shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">Membership Relations</div>
                      <div className="text-slate-600">membership@Chhattisgarh Solar Business Welfare Association.org</div>
                      <div className="text-xs text-slate-400 mt-0.5">+1 (202) 555-0199 Ext. 4</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-indigo-100 text-[#2563EB] rounded-xl shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">Washington D.C. Headquarters</div>
                      <div className="text-slate-600 leading-relaxed">
                        1200 Pennsylvania Ave NW, Suite 800<br />
                        Washington, D.C. 20004
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-slate-200 text-slate-700 rounded-xl shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">Operating Hours</div>
                      <div className="text-slate-600">Monday - Friday: 8:30 AM - 6:00 PM EST</div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Map Placeholder Card */}
              <Card className="p-0 overflow-hidden border border-slate-200 shadow-soft">
                <div className="h-64 bg-slate-900 relative flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                    alt="Map location overview"
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 text-slate-900 font-bold text-xs">
                    <MapPin className="w-4 h-4 text-[#F59E0B]" />
                    Chhattisgarh Solar Business Welfare Association National HQ, Washington D.C.
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <Card className="p-8 sm:p-12 border border-slate-200 shadow-soft-lg">
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Send an Inquiry</h3>
                <p className="text-slate-600 text-sm mb-8">
                  Fill out the form below and your message will be routed directly to the appropriate committee lead.
                </p>

                {submitted ? (
                  <div className="p-8 bg-sky-50 rounded-2xl border border-sky-200 text-center space-y-4">
                    <CheckCircle2 className="w-16 h-16 text-[#2563EB] mx-auto animate-bounce" />
                    <h4 className="text-2xl font-extrabold text-slate-900">Message Received!</h4>
                    <p className="text-slate-600 text-sm">
                      Thank you for contacting Chhattisgarh Solar Business Welfare Association. A member of our team will respond to <span className="font-bold">{formData.email}</span> within 1 business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Smith"
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="j.smith@company.com"
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Inquiry Topic</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A] focus:outline-none bg-white"
                      >
                        <option value="Media">Media & Press Request</option>
                        <option value="Membership">Corporate Membership Inquiry</option>
                        <option value="Policy">Legislative & Policy Briefings</option>
                        <option value="Events">Conference Speaking & RSVP</option>
                        <option value="Accessibility">WCAG AA Accessibility Feedback</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Message</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Provide details regarding your inquiry..."
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#1E3A8A] focus:outline-none"
                      />
                    </div>

                    <Button variant="primary" size="lg" type="submit" className="w-full justify-center" icon={<Send className="w-4 h-4" />}>
                      Send Executive Message
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

