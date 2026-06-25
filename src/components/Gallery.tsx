/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Calendar, MapPin, X, ZoomIn, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

interface GalleryProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onSelectServiceForQuote }) => {
  const [filter, setFilter] = useState<'all' | 'heating' | 'plumbing' | 'bathroom'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'heating', label: 'Boilers & Heating' },
    { value: 'plumbing', label: 'Plumbing Works' },
    { value: 'bathroom', label: 'Bespoke Bathrooms' }
  ];

  const filteredProjects = PROJECTS.filter(proj => {
    if (filter === 'all') return true;
    return proj.category === filter;
  });

  return (
    <section id="gallery" className="relative py-20 md:py-28 bg-slate-950 overflow-hidden">
      {/* Decorative grids */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-96 bg-gradient-to-b from-blue-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
            Work Showcase
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our Completed Projects in Leicester
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Take a look at some of our plumbing, heating installations, and full bathroom renovations. We take pride in clean lines and surgical pipework.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10" id="gallery-filters">
          {categories.map((cat) => {
            const isActive = filter === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value as any)}
                className={`rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold tracking-wide transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-sky-500 text-slate-950 border-sky-500 shadow-md shadow-sky-500/10'
                    : 'bg-slate-900 text-slate-400 border-slate-800/80 hover:border-slate-700 hover:text-white'
                }`}
                id={`filter-btn-${cat.value}`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          id="gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group relative rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-lg cursor-pointer aspect-square"
                id={`project-card-${proj.id}`}
              >
                {/* Background Image */}
                <img
                  src={proj.imageUrl}
                  alt={proj.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-all duration-300" />

                {/* Corner Category Tag */}
                <span className="absolute top-4 left-4 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-800 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-400">
                  {proj.category}
                </span>

                {/* Hover zoom icon */}
                <div className="absolute top-4 right-4 h-8 w-8 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                  <ZoomIn size={16} />
                </div>

                {/* Info Text Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5 space-y-2 text-left">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block">
                    Leicester Work
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-1">
                    {proj.title}
                  </h3>
                  <p className="text-slate-300 text-xs line-clamp-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    {proj.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
                id="lightbox-backdrop"
              />

              {/* Lightbox Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
                id="lightbox-content-card"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 rounded-lg bg-slate-950/80 backdrop-blur-sm border border-slate-800 p-2 text-slate-400 hover:text-white transition-colors"
                  aria-label="Close Lightbox"
                  id="close-lightbox-btn"
                >
                  <X size={18} />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Left Side: Large image preview */}
                  <div className="md:col-span-7 bg-slate-950 aspect-video md:aspect-auto md:h-[480px]">
                    <img
                      src={selectedProject.imageUrl}
                      alt={selectedProject.title}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Right Side: Work Information */}
                  <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between text-left space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-sky-500/10 border border-sky-500/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-400">
                          {selectedProject.category}
                        </span>
                        {selectedProject.completionDate && (
                          <span className="flex items-center gap-1 text-xs text-slate-400">
                            <Calendar size={13} />
                            <span>{selectedProject.completionDate}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {selectedProject.title}
                      </h3>

                      <p className="text-slate-300 text-sm leading-relaxed">
                        {selectedProject.description}
                      </p>

                      <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
                        <MapPin size={14} className="text-sky-400" />
                        <span>Leicester, United Kingdom (Standard Area)</span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-800/80 space-y-3">
                      <button
                        onClick={() => {
                          onSelectServiceForQuote(
                            selectedProject.category === 'heating' 
                              ? 'Boiler Installation & Servicing' 
                              : selectedProject.category === 'bathroom'
                              ? 'Bathroom Installations'
                              : 'General Plumbing Services'
                          );
                          setSelectedProject(null);
                        }}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 py-3 text-xs font-bold text-slate-950 transition-colors shadow-md shadow-sky-500/10 cursor-pointer"
                        id="lightbox-book-btn"
                      >
                        <span>Book a Similar Project</span>
                        <ArrowRight size={14} />
                      </button>
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="w-full rounded-xl bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white py-3 text-xs font-bold transition-all cursor-pointer"
                      >
                        Back to Gallery
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
