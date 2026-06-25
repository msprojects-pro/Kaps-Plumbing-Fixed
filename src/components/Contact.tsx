/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log('--- KAPS Plumbing & Heating - General Message Received ---');
      console.log('Timestamp:', new Date().toISOString());
      console.log('Sender Name:', formData.name);
      console.log('Sender Email:', formData.email);
      console.log('Sender Phone:', formData.phone);
      console.log('Subject:', formData.subject);
      console.log('Message Detail:', formData.message);
      console.log('----------------------------------------------------------');

      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'General Inquiry',
      message: ''
    });
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-slate-950 overflow-hidden">
      {/* Decorative backdrop mesh */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            We Are Always Ready to Help
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Have a project in mind, need a boiler health-check, or facing a sudden plumbing emergency? Contact KAPS today for Leicester's most reliable response.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Contact details + Cover map */}
          <div className="lg:col-span-5 space-y-8 text-left" id="contact-info-block">
            
            {/* Direct Contact Cards Stack */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider border-b border-slate-900 pb-2">
                Business Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {/* Phone Card */}
                <a
                  href="tel:07568500415"
                  className="flex items-start gap-4 rounded-xl border border-slate-900 bg-slate-900/40 p-4 hover:border-slate-800 transition-colors"
                >
                  <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Phone / WhatsApp</h4>
                    <p className="text-white font-bold text-base mt-0.5">07568 500415</p>
                    <span className="text-[10px] text-emerald-400 font-semibold block mt-1">★ Available 24 Hours</span>
                  </div>
                </a>

                {/* Email Card */}
                <a
                  href="mailto:info@kapsplumbing.co.uk"
                  className="flex items-start gap-4 rounded-xl border border-slate-900 bg-slate-900/40 p-4 hover:border-slate-800 transition-colors"
                >
                  <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Email Inquiry</h4>
                    <p className="text-white font-bold text-sm sm:text-base mt-0.5 truncate">info@kapsplumbing.co.uk</p>
                    <span className="text-[10px] text-slate-500 block mt-1">Response within 12 hours</span>
                  </div>
                </a>

                {/* Location Card */}
                <div className="flex items-start gap-4 rounded-xl border border-slate-900 bg-slate-900/40 p-4">
                  <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Location Cover</h4>
                    <p className="text-white font-bold text-base mt-0.5">Leicester, UK</p>
                    <span className="text-[10px] text-slate-400 block mt-1">Serving all surrounding districts</span>
                  </div>
                </div>

                {/* Clock Card */}
                <div className="flex items-start gap-4 rounded-xl border border-slate-900 bg-slate-900/40 p-4">
                  <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Opening Hours</h4>
                    <p className="text-white font-bold text-base mt-0.5">Always Open</p>
                    <span className="text-[10px] text-emerald-400 font-semibold block mt-1">24/7/365 Emergency Dispatch</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Message Submission Form */}
          <div className="lg:col-span-7 bg-slate-900/40 rounded-2xl border border-slate-900 p-6 md:p-8 text-left" id="contact-form-block">
            
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-5" id="contact-message-form">
                <div className="mb-4">
                  <h3 className="font-display text-xl font-bold text-white">
                    Send Us a Message
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1">
                    Complete this form and our local Leicester office will reply with helpful guidelines and schedules.
                  </p>
                </div>

                {/* Name & Email Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Your Name <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm"
                      id="contact-name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Email Address <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="sarah@example.com"
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm"
                      id="contact-email"
                    />
                  </div>
                </div>

                {/* Phone & Subject Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Phone Number <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 07568 500415"
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm"
                      id="contact-phone"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm cursor-pointer"
                      id="contact-subject"
                    >
                      <option value="General Inquiry">General Inquiry / Question</option>
                      <option value="Emergency Repair">Emergency Boiler / Pipe Repair</option>
                      <option value="Bathroom Project">Custom Bathroom Remodeling</option>
                      <option value="Boiler Service">Boiler Servicing Appointment</option>
                    </select>
                  </div>
                </div>

                {/* Message detail */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Your Message <span className="text-sky-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe what we can help you with today..."
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm resize-none"
                    id="contact-message"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 py-3.5 text-sm font-bold text-slate-950 transition-colors shadow-md shadow-sky-500/10 cursor-pointer"
                  id="contact-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success visual card */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-5"
                id="contact-success"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-slate-300 text-sm max-w-sm mx-auto mt-2 leading-relaxed">
                    Thank you, <strong className="text-white font-medium">{formData.name}</strong>. Your message regarding <span className="text-sky-400 font-semibold">"{formData.subject}"</span> has been captured.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-900 bg-slate-950 p-4 max-w-xs mx-auto text-xs text-slate-400 space-y-1">
                  <p>Our Leicester dispatcher has been alerted.</p>
                  <p className="text-white font-medium">Estimated callback: within 2 hours</p>
                </div>
                <button
                  onClick={handleReset}
                  className="rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 px-6 py-2.5 text-xs font-bold transition-all cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
