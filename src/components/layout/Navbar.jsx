import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import Button from '../ui/Button';

export default function Navbar({ onOpenAdmission }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Editorial Top Canopy Ribbon */}
      <div className="bg-[#152C22] text-[#F6F1E7] py-2 px-4 text-[11px] sm:text-xs font-mono tracking-wide border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="w-2 h-2 rounded-full bg-[#E89D16] animate-pulse shrink-0" />
            <span className="text-[#E89D16] font-semibold uppercase truncate">
              {schoolContent.brand.badge}
            </span>
            <span className="text-white/30 hidden md:inline">/</span>
            <span className="text-[#F6F1E7]/80 hidden md:inline truncate">
              Nursery, LKG–UKG & Classes 1–8 · Small Cohort Admissions
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline text-[#F6F1E7]/70">
              {schoolContent.brand.contact.hours}
            </span>
            <a
              href={schoolContent.brand.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E89D16] hover:text-white underline underline-offset-4 transition-colors font-semibold whitespace-nowrap"
            >
              Admissions Chat
            </a>
          </div>
        </div>
      </div>

      {/* Main Architectural Folio Navigation */}
      <header
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'py-3 bg-[#F6F1E7]/95 backdrop-blur-md border-[#152C22]/15 shadow-[0_8px_30px_rgba(21,44,34,0.06)]'
            : 'py-4 bg-[#F6F1E7]/90 backdrop-blur-xs border-[#152C22]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Bespoke Oak Leaf Brand Mark */}
          <a
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
            aria-label="Little Oak Home"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#152C22] flex items-center justify-center shadow-sm group-hover:bg-[#1E3E30] transition-colors">
              <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
                <path
                  d="M18 5C12.5 9.5 9 14.5 9 20.5C9 25.7 13 29.5 18 29.5C23 29.5 27 25.7 27 20.5C27 14.5 23.5 9.5 18 5Z"
                  fill="#E89D16"
                />
                <path d="M18 9.5V28" stroke="#152C22" strokeWidth="1.8" strokeLinecap="round" />
                <path
                  d="M18 16L23 12.5M18 21L13 17.5M18 24L23 20.5"
                  stroke="#152C22"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="18" cy="31.5" r="1.8" fill="#D15B3B" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#152C22] leading-none">
                {schoolContent.brand.name}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#152C22]/60 mt-1">
                Nursery — Class 8
              </span>
            </div>
          </a>

          {/* Clean Editorial Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {schoolContent.navigation.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-heading font-semibold text-[#152C22]/75 hover:text-[#D15B3B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#D15B3B] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${schoolContent.brand.contact.phone}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#152C22]/75 hover:text-[#152C22] transition-colors"
              title="Call Admissions Office"
            >
              <Phone className="w-3.5 h-3.5 text-[#D15B3B]" />
              <span className="hidden xl:inline">{schoolContent.brand.contact.phone}</span>
            </a>

            <Button
              variant="forest"
              size="sm"
              bounce
              onClick={onOpenAdmission}
            >
              Apply for 2026–27
            </Button>
          </div>

          {/* Mobile Menu Control */}
          <div className="flex lg:hidden items-center gap-2">
            <Button
              variant="forest"
              size="sm"
              onClick={onOpenAdmission}
              className="text-xs px-3.5 py-1.5"
            >
              Apply
            </Button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#152C22] hover:bg-[#152C22]/5 rounded-xl focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#F6F1E7] border-b border-[#152C22]/15 px-6 py-5 shadow-xl z-30"
          >
            <nav className="flex flex-col divide-y divide-[#152C22]/10">
              {schoolContent.navigation.links.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-sm font-heading font-semibold text-[#152C22] hover:text-[#D15B3B] py-3"
                >
                  <span>{link.label}</span>
                  <span className="text-[11px] font-mono text-[#152C22]/40">0{idx + 1}</span>
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-2.5">
                <Button
                  variant="forest"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmission();
                  }}
                >
                  Apply for Admission
                </Button>
                <a
                  href={schoolContent.brand.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#2F855A] text-white text-xs font-heading font-bold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Admissions Desk</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
