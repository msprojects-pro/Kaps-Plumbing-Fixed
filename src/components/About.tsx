/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Calendar, Trophy, Wrench, ChevronRight } from 'lucide-react';

interface AboutProps {
  onOpenQuote: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenQuote }) => {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-slate-950 overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Premium Image Stack / Visual Collage */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0" id="about-image-collage">
            {/* Main Background Image card */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl aspect-[4/5] max-w-sm mx-auto lg:mx-0">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800"
                alt="Expert Boiler Fitting and Pipe Welding"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
            </div>

            {/* Overlapping Secondary Image Card */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 w-44 sm:w-56 rounded-2xl overflow-hidden border-2 border-slate-900 bg-slate-900 p-2 shadow-2xl hidden sm:block"
            >
              <div className="rounded-xl overflow-hidden aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1585131131100-c9ffd9464e1c?auto=format&fit=crop&q=80&w=400"
                  alt="Precision Copper Pipework"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* Float badge for 2023 Establishment */}
            <div className="absolute -top-6 -left-4 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl border border-sky-400/20 px-5 py-4 text-center shadow-xl">
              <span className="block font-display text-2xl font-black text-slate-950">2023</span>
              <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-950">Established</span>
            </div>
          </div>

          {/* Right Side: Editorial Content Section */}
          <div className="lg:col-span-7 space-y-6 text-left" id="about-content-section">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                Craftsmanship &amp; Reliability
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Leicester's Premier Plumbing &amp; Heating Specialists
              </h2>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Established in <strong className="text-white font-semibold">2023</strong> in Leicester, United Kingdom, <strong className="text-sky-400 font-semibold">KAPS Plumbing &amp; Heating</strong> was founded on a simple principle: offering premium plumbing and engineering standards with transparent, honest pricing.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              Whether updating an older residential system to an A-rated energy-efficient combi boiler, diagnosing complex central heating faults, or hand-crafting a luxury master bathroom en-suite, our qualified technicians ensure strict safety compliance and surgical precision.
            </p>

            {/* Bullet Point Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-900">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-slate-900 text-sky-400 shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold">Gas Safe Registered</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Fully legal &amp; certified gas engineering</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-slate-900 text-sky-400 shrink-0">
                  <Trophy size={18} />
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold">Premium Materials</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Sourced from top industry brands only</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-slate-900 text-sky-400 shrink-0">
                  <Calendar size={18} />
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold">Always On-Time</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Punctual arrival with precise time slots</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-slate-900 text-sky-400 shrink-0">
                  <Wrench size={18} />
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold">Comprehensive Warranties</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Up to 10-year boiler manufacturer guarantees</p>
                </div>
              </div>
            </div>

            {/* Direct prompt callout */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={onOpenQuote}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 px-6 py-3 text-sm font-bold text-slate-950 transition-colors shadow-md shadow-sky-500/10 cursor-pointer"
              >
                <span>Request a Free Survey</span>
                <ChevronRight size={16} />
              </button>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-slate-400 font-medium">On-Call Engineers Available Right Now</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
