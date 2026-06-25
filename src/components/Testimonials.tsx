/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, MapPin, BadgeCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="relative py-20 md:py-28 bg-slate-900 border-y border-slate-950 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
            Reviews
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Loved By Leicester Homeowners
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Read real feedback from our domestic clients, local landlords, and businesses across Leicestershire about our responsiveness and premium finishing.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="testimonials-grid">
          {TESTIMONIALS.map((test, index) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={test.id}
              className="relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-950 p-6 md:p-8 shadow-xl hover:border-slate-700 transition-all group"
              id={`testimonial-card-${test.id}`}
            >
              {/* Giant elegant background quote symbol */}
              <div className="absolute top-6 right-6 text-slate-900 group-hover:text-slate-800 transition-colors">
                <Quote size={54} className="opacity-40" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* Stars Rating Row */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>

                {/* Narrative text review */}
                <p className="text-slate-300 text-sm sm:text-base italic leading-relaxed text-left">
                  "{test.content}"
                </p>
              </div>

              {/* Reviewer Metadata */}
              <div className="mt-6 pt-5 border-t border-slate-900/80 flex items-center justify-between relative z-10">
                <div className="text-left space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-sm font-bold text-white">
                      {test.name}
                    </span>
                    <BadgeCheck size={14} className="text-sky-400" />
                  </div>
                  <span className="text-slate-500 text-xs block">
                    {test.role}
                  </span>
                </div>

                {test.location && (
                  <div className="flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-slate-400 border border-slate-800">
                    <MapPin size={11} className="text-sky-400" />
                    <span>{test.location}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Local Verification Badge Callout */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            100% Verified Customer Reviews from Oadby, Knighton, and Stoneygate districts.
          </p>
        </div>

      </div>
    </section>
  );
};
