/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, ShieldCheck, MapPin, MessageCircle, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-slate-950"
    >
      {/* Background Image with Charcoal & Sky Blue Gradient Layer overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600"
          alt="Modern Heating & Plumbing Installation"
          className="h-full w-full object-cover object-center opacity-30 select-none pointer-events-none"
          referrerPolicy="no-referrer"
        />
        {/* Radial vignette and linear gradients to direct focus and hold white text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Status Indicator Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-500/25 px-3 py-1.5 text-sky-400 text-xs font-bold tracking-wider uppercase"
            >
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
              <span>Leicestershire's Plumbing &amp; Heating Experts</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
              id="hero-headline"
            >
              Premium Heating &amp; Plumbing <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
                Crafted to Last
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-300 text-base sm:text-lg md:text-xl font-normal max-w-xl leading-relaxed"
              id="hero-subheadline"
            >
              Specialising in professional plumbing, heating, and custom bathroom services for residential homes and commercial spaces across Leicester. Established 2023.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
              id="hero-cta-group"
            >
              <button
                onClick={onOpenQuote}
                className="flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/15 hover:shadow-sky-500/25 transition-all group cursor-pointer"
                id="hero-primary-quote-btn"
              >
                <span>Request a Free Quote</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="tel:07568500415"
                className="flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 px-6 py-3.5 text-sm font-bold text-white transition-all"
                id="hero-call-btn"
              >
                <Phone size={15} className="text-sky-400 animate-bounce" />
                <span>Call 07568 500415</span>
              </a>
            </motion.div>

            {/* Hero Quick Trust Accents */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-900"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-slate-900 text-sky-400">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider">Gas Safe Standards</h4>
                  <p className="text-slate-400 text-[11px]">Fully Certified Work</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-slate-900 text-sky-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider">Local Experts</h4>
                  <p className="text-slate-400 text-[11px]">Based in Leicester</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="p-2 rounded-lg bg-slate-900 text-sky-400">
                  <Calendar size={18} />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider">Established 2023</h4>
                  <p className="text-slate-400 text-[11px]">Modern Engineering</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Trust Banner Card (Desktop layout right side) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-md p-6 shadow-2xl overflow-hidden group">
              {/* Highlight background elements */}
              <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl from-sky-500/10 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 h-16 w-16 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-tr-full" />

              <h3 className="font-display text-lg font-bold text-white mb-4">
                Need Urgent Plumbing Repairs?
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-xl bg-slate-950/50 border border-slate-800/50 p-3.5">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 mt-1.5 animate-ping" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">24/7 Rapid Dispatch</h4>
                    <p className="text-xs text-slate-300 mt-0.5">Burst pipes, water leaks, or boiler failures resolved instantly.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-slate-950/50 border border-slate-800/50 p-3.5">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-sky-400 mt-1.5" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400">Always Open</h4>
                    <p className="text-xs text-slate-300 mt-0.5">Our engineers are on-call nights, weekends, and holidays.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-slate-950/50 border border-slate-800/50 p-3.5">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-slate-500 mt-1.5" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Leicester &amp; Surrounds</h4>
                    <p className="text-xs text-slate-300 mt-0.5">Prompt response to Oadby, Knighton, Stoneygate, and surrounding towns.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col gap-2">
                <a
                  href="https://wa.me/447568500415"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 py-3 text-sm font-bold text-slate-950 transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
                >
                  <MessageCircle size={16} />
                  <span>Chat on WhatsApp</span>
                </a>
                <div className="text-center">
                  <span className="text-[10px] text-slate-400">Direct response from on-duty plumber</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative slant spacer */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-950 to-transparent z-10" />
    </section>
  );
};
