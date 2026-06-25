/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Mail, MapPin, Shield, CheckCircle, Flame, ArrowUp } from 'lucide-react';
import { KapsLogo } from './KapsLogo';

export const Footer: React.FC = () => {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 border-t border-slate-900 overflow-hidden" id="main-footer">
      {/* Background visual details */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand/Logo column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <KapsLogo size="lg" />
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Premium, highly reliable plumbing &amp; heating solutions based in Leicester, United Kingdom. Specialising in boiler replacements, central heating fault-finding, and bespoke bathroom upgrades.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <Shield size={14} className="text-sky-400" />
                <span>Gas Safe Standards</span>
              </span>
              <span className="h-4 w-px bg-slate-800" />
              <span className="flex items-center gap-1">
                <CheckCircle size={14} className="text-sky-400" />
                <span>Fully Insured Work</span>
              </span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-slate-400 hover:text-white transition-colors">
                  Home Overview
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 hover:text-white transition-colors">
                  Who We Are
                </a>
              </li>
              <li>
                <a href="#services" className="text-slate-400 hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-slate-400 hover:text-white transition-colors">
                  Work Gallery
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-slate-400 hover:text-white transition-colors">
                  Reviews &amp; Trust
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 text-left space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest">
              Direct Contact
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Phone / WhatsApp</span>
                  <a href="tel:07568500415" className="text-white hover:text-sky-400 font-bold mt-0.5 block transition-colors">
                    07568 500415
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail size={16} className="text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Support</span>
                  <a href="mailto:info@kapsplumbing.co.uk" className="text-white hover:text-sky-400 mt-0.5 block transition-colors">
                    info@kapsplumbing.co.uk
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Base Location</span>
                  <span className="text-white mt-0.5 block">
                    Leicester, United Kingdom
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1 text-center sm:text-left">
            <p>
              &copy; {currentYear} KAPS Plumbing &amp; Heating. All Rights Reserved. Established 2023.
            </p>
            <p className="text-[10px] text-slate-600">
              Disclaimer: Boiler, heating, and gas-related installation works must always be carried out by a certified Gas Safe Registered professional.
            </p>
          </div>

          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 px-4 py-2.5 text-slate-300 hover:text-white transition-all cursor-pointer"
            aria-label="Scroll back to top"
            id="back-to-top-btn"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} className="text-sky-400 animate-bounce" />
          </button>
        </div>
      </div>
    </footer>
  );
};
