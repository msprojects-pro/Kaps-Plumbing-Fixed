/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle, Phone, Clock, ShieldAlert } from 'lucide-react';
import { QuoteRequest } from '../types';
import { SERVICES } from '../data';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  preSelectedService = ''
}) => {
  const [formData, setFormData] = useState<QuoteRequest>({
    name: '',
    phone: '',
    email: '',
    service: preSelectedService || SERVICES[0].title,
    message: '',
    urgency: 'routine'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync pre-selected service when changed
  React.useEffect(() => {
    if (preSelectedService) {
      setFormData(prev => ({ ...prev, service: preSelectedService }));
    }
  }, [preSelectedService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUrgencyChange = (urgency: 'routine' | 'urgent' | 'emergency') => {
    setFormData(prev => ({ ...prev, urgency }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      console.log('--- KAPS Plumbing & Heating - Quote Request Submitted ---');
      console.log('Timestamp:', new Date().toISOString());
      console.log('Client Name:', formData.name);
      console.log('Phone:', formData.phone);
      console.log('Email:', formData.email);
      console.log('Requested Service:', formData.service);
      console.log('Urgency Level:', formData.urgency.toUpperCase());
      console.log('Message Detail:', formData.message);
      console.log('---------------------------------------------------------');

      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: SERVICES[0].title,
      message: '',
      urgency: 'routine'
    });
    setIsSuccess(false);
  };

  const handleClose = () => {
    onClose();
    // Reset after transition finishes
    setTimeout(resetForm, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            id="modal-backdrop"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
            id="quote-modal-container"
          >
            {/* Top decorative blue line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X size={20} />
            </button>

            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="p-6 md:p-8" id="quote-request-form">
                <div className="mb-6">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Request a Free Quote
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Tell us what you need, and our Leicester-based experts will get back to you promptly.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Your Full Name <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Smith"
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm"
                      id="input-name"
                    />
                  </div>

                  {/* Phone & Email Row */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                        Phone / WhatsApp <span className="text-sky-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 07568 500415"
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm"
                        id="input-phone"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm"
                        id="input-email"
                      />
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Service Needed <span className="text-sky-400">*</span>
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm appearance-none cursor-pointer"
                      id="select-service"
                    >
                      {SERVICES.map(svc => (
                        <option key={svc.id} value={svc.title} className="bg-slate-900">
                          {svc.title}
                        </option>
                      ))}
                      <option value="Other Service" className="bg-slate-900">Other / Multiple Services</option>
                    </select>
                  </div>

                  {/* Urgency Level Buttons */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Urgency Level
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['routine', 'urgent', 'emergency'] as const).map(level => {
                        const isSelected = formData.urgency === level;
                        let btnStyle = '';
                        if (isSelected) {
                          if (level === 'emergency') btnStyle = 'bg-red-500/20 border-red-500 text-red-400';
                          else if (level === 'urgent') btnStyle = 'bg-amber-500/20 border-amber-500 text-amber-400';
                          else btnStyle = 'bg-sky-500/20 border-sky-500 text-sky-400';
                        } else {
                          btnStyle = 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200';
                        }

                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => handleUrgencyChange(level)}
                            className={`rounded-lg border py-2 text-center text-xs font-semibold capitalize tracking-wide transition-all ${btnStyle}`}
                            id={`urgency-${level}`}
                          >
                            {level}
                          </button>
                        );
                      })}
                    </div>

                    {formData.urgency === 'emergency' && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2.5 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-950/20 p-2.5 text-red-400 text-xs"
                      >
                        <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-semibold block">Need Immediate Assistance?</strong>
                          We respond 24/7. Call or WhatsApp us directly at <a href="tel:07568500415" className="font-bold underline hover:text-white">07568 500415</a> for rapid dispatch!
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Message details */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Describe the Issue or Project Details
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please share details such as boiler brand, leak location, bathroom measurements, or preferred schedule..."
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all text-sm resize-none"
                      id="textarea-message"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 py-3 text-center text-sm font-bold text-slate-950 hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-sky-500/10 cursor-pointer"
                  id="submit-quote-btn"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                      Processing Request...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Submit Request
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 text-center"
                id="modal-success-screen"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 mb-4">
                  <CheckCircle size={32} />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  Request Received!
                </h3>
                <p className="text-slate-300 text-sm max-w-sm mx-auto mb-6">
                  Thank you, <strong className="text-white font-medium">{formData.name}</strong>. Your quote inquiry for <strong className="text-sky-400 font-semibold">{formData.service}</strong> has been logged.
                </p>

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 mb-6 text-left text-xs text-slate-400 max-w-sm mx-auto space-y-2">
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span>Reference Status:</span>
                    <span className="font-semibold text-emerald-400 uppercase">Received</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span>Urgency level:</span>
                    <span className={`font-semibold capitalize ${formData.urgency === 'emergency' ? 'text-red-400' : formData.urgency === 'urgent' ? 'text-amber-400' : 'text-sky-400'}`}>
                      {formData.urgency}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated response time:</span>
                    <span className="font-semibold text-white">
                      {formData.urgency === 'emergency' ? 'Within 30 mins' : formData.urgency === 'urgent' ? 'Within 2 hours' : 'Within 24 hours'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row justify-center max-w-sm mx-auto">
                  <a
                    href="tel:07568500415"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition-colors"
                  >
                    <Phone size={14} className="text-sky-400" />
                    Call 07568 500415
                  </a>
                  <button
                    onClick={handleClose}
                    className="flex-1 rounded-lg bg-sky-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer"
                  >
                    Done & Close
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
