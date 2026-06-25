/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MessageCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export const FloatingCTA: React.FC = () => {
  return (
    <div className="lg:hidden fixed bottom-4 left-4 right-4 z-30 pointer-events-none" id="floating-cta-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
        className="pointer-events-auto flex items-center gap-2 rounded-2xl bg-slate-950/90 backdrop-blur-md border border-slate-800 p-2.5 shadow-2xl"
      >
        {/* Rapid Call Blue Action */}
        <a
          href="tel:07568500415"
          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-sky-500 text-slate-950 font-extrabold py-3 text-xs uppercase tracking-wider transition-all hover:bg-sky-400 active:scale-95 shadow-md shadow-sky-500/10"
          id="floating-call-mobile"
        >
          <Phone size={14} fill="currentColor" />
          <span>Call Plumber</span>
        </a>

        {/* WhatsApp Chat Green Action */}
        <a
          href="https://wa.me/447568500415"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold py-3 text-xs uppercase tracking-wider transition-all hover:bg-emerald-400 active:scale-95 shadow-md shadow-emerald-500/10"
          id="floating-whatsapp-mobile"
        >
          <MessageCircle size={14} fill="currentColor" />
          <span>WhatsApp</span>
        </a>
      </motion.div>
    </div>
  );
};
