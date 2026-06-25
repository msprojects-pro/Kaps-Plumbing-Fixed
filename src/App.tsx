/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { FloatingCTA } from './components/FloatingCTA';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState('');

  const handleOpenQuote = () => {
    setPreSelectedService('');
    setIsQuoteOpen(true);
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPreSelectedService(serviceTitle);
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 antialiased selection:bg-sky-500 selection:text-slate-950 overflow-x-hidden w-full relative" id="app-root">
      {/* Premium Glassmorphic Header */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Single Page Layout */}
      <main>
        {/* Full-screen Hero Banner */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* Narrative Core Foundation Section */}
        <About onOpenQuote={handleOpenQuote} />

        {/* Dynamic Interactive Services grid */}
        <Services onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Work Gallery showcase with Lightbox capabilities */}
        <Gallery onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Dynamic Reviews and stars grid */}
        <Testimonials />

        {/* Fully functional message form and Area Cover map */}
        <Contact />
      </main>

      {/* Trust-oriented Footer */}
      <Footer />

      {/* Interactive pop-up Quote Request Form */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        preSelectedService={preSelectedService}
      />

      {/* Sticky Mobile Direct CTA Shortcuts */}
      <FloatingCTA />
    </div>
  );
}
