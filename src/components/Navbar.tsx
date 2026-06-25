/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare, Clock } from 'lucide-react';
import { KapsLogo } from './KapsLogo';

interface NavbarProps {
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background change on scroll
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Highlight active section
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 120; // Offset for navbar height

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(navLinks[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const offset = 80; // height of navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-900 py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
      id="main-navbar"
    >
      {/* Top micro bar for direct contact */}
      {!scrolled && (
        <div className="hidden md:block max-w-7xl mx-auto px-6 mb-3 border-b border-white/5 pb-2">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-sky-400" />
                <span>Open 24/7 for Emergencies</span>
              </span>
              <span className="h-3 w-px bg-slate-800" />
              <span>Based in Leicester, United Kingdom</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-400 font-semibold uppercase tracking-wider">Always Open</span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, 'home')}
            className="focus:outline-none"
          >
            <KapsLogo size="md" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className={`relative py-2 text-sm font-semibold tracking-wide transition-colors ${
                        isActive ? 'text-sky-400' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="activeIndicator"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="h-6 w-px bg-slate-800" />

            {/* Quote and Call Actions */}
            <div className="flex items-center gap-3">
              <a
                href="tel:07568500415"
                className="flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-800 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800 hover:border-slate-700 transition-all"
                id="nav-call-btn"
              >
                <Phone size={14} className="text-sky-400" />
                <span>07568 500415</span>
              </a>
              <button
                onClick={onOpenQuote}
                className="rounded-xl bg-sky-500 hover:bg-sky-400 px-4.5 py-2 text-sm font-bold text-slate-950 shadow-md shadow-sky-500/10 hover:shadow-sky-500/20 transition-all cursor-pointer"
                id="nav-quote-btn"
              >
                Free Quote
              </button>
            </div>
          </nav>

          {/* Mobile Menu Action */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href="tel:07568500415"
              className="flex items-center justify-center p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sky-400 hover:text-sky-300 transition-colors"
              aria-label="Call KAPS Plumbing"
            >
              <Phone size={18} />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-slate-950 border-b border-slate-900 overflow-hidden"
            id="mobile-menu-drawer"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
              <ul className="space-y-4">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.li
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={link.id}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => handleLinkClick(e, link.id)}
                        className={`block py-1.5 text-base font-bold tracking-wide transition-colors ${
                          isActive ? 'text-sky-400 pl-2 border-l-2 border-sky-500' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="h-px bg-slate-900" />

              <div className="flex flex-col gap-3">
                <a
                  href="https://wa.me/447568500415"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 py-3 text-sm font-bold text-emerald-400 hover:bg-emerald-500/20 transition-all"
                >
                  <MessageSquare size={16} />
                  <span>WhatsApp Chat</span>
                </a>
                <a
                  href="tel:07568500415"
                  className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 py-3 text-sm font-bold text-white hover:bg-slate-800 transition-all"
                >
                  <Phone size={16} className="text-sky-400" />
                  <span>Call 07568 500415</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenQuote();
                  }}
                  className="rounded-xl bg-sky-500 py-3 text-sm font-bold text-slate-950 text-center shadow-md shadow-sky-500/10 hover:bg-sky-400 transition-all cursor-pointer"
                >
                  Get a Free Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
