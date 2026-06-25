/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data';
import { LucideIcon } from './LucideIcon';
import { Service } from '../types';

interface ServicesProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForQuote }) => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setActiveCard(activeCard === id ? null : id);
  };

  return (
    <section id="services" className="relative py-20 md:py-28 bg-slate-900 border-y border-slate-950 overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
            Expert Solutions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Comprehensive Plumbing &amp; Heating Services
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Professional, fully insured domestic and commercial engineering across Leicestershire. Click on any service card below to view detailed features and request a customized quote.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="services-grid">
          {SERVICES.map((svc) => {
            const isExpanded = activeCard === svc.id;

            return (
              <motion.div
                key={svc.id}
                layout
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`relative flex flex-col justify-between rounded-2xl border bg-slate-950 p-6 shadow-xl hover:shadow-2xl transition-all group overflow-hidden ${
                  isExpanded 
                    ? 'border-sky-500 ring-1 ring-sky-500/20 md:col-span-2 lg:col-span-2' 
                    : 'border-slate-800/80 hover:border-slate-700'
                }`}
                id={`service-card-${svc.id}`}
              >
                {/* Decorative absolute element */}
                <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-sky-500/5 to-transparent rounded-bl-full group-hover:from-sky-500/10 transition-colors" />

                <div className="space-y-4">
                  {/* Icon & Urgency status if emergency */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950 transition-all duration-300 shadow-inner">
                      <LucideIcon name={svc.iconName} size={22} />
                    </div>
                    {svc.id === 'emergency-plumbing' && (
                      <span className="rounded-full bg-red-500/10 border border-red-500/20 px-2.5 py-0.5 text-[10px] font-bold text-red-400 animate-pulse uppercase tracking-wider">
                        24hr Response
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2 text-left">
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {svc.description}
                    </p>
                  </div>

                  {/* Detailed Features Accordion Expansion */}
                  <AnimatePresence>
                    {isExpanded && svc.highlights && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="pt-4 border-t border-slate-900/80 mt-2 space-y-2 text-left"
                      >
                        <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2.5 text-sky-400">
                          Included in Service:
                        </h4>
                        <ul className="space-y-2">
                          {svc.highlights.map((highlight, index) => (
                            <li key={index} className="flex items-center gap-2 text-xs text-slate-300">
                              <CheckCircle2 size={14} className="text-sky-400 shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Card CTA Actions */}
                <div className="mt-6 pt-4 border-t border-slate-900/50 flex items-center justify-between gap-4">
                  <button
                    onClick={() => toggleCard(svc.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                    id={`toggle-details-${svc.id}`}
                  >
                    <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                    <ChevronRight size={14} className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </button>

                  <button
                    onClick={() => onSelectServiceForQuote(svc.title)}
                    className="flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300 group-hover:translate-x-0.5 transition-all cursor-pointer"
                    id={`card-quote-${svc.id}`}
                  >
                    <span>Book Service</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive trust footer of services */}
        <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-950 p-6 md:p-8 text-left max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              Gas Safe Registered Engineers Only
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
              All gas work (boilers, cookers, hobs) is performed in strict compliance with the UK health and safety legislation by registered, fully vetted heating engineers.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-5 py-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Call Duty Officer:</span>
            <a href="tel:07568500415" className="text-white hover:text-sky-400 font-extrabold text-base transition-colors">
              07568 500415
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
