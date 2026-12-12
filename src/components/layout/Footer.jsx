import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import Button from '../ui/Button';

export default function Footer({ onOpenAdmission }) {
  return (
    <footer className="relative bg-[#111C17] text-[#F6F1E7] pt-16 pb-12 overflow-hidden border-t-4 border-[#E89D16]">
      {/* Monumental Editorial Watermark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none text-[15vw] font-display font-bold text-white/[0.03] leading-none whitespace-nowrap z-0"
        aria-hidden="true"
      >
        LITTLE OAK
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Invitation Strip */}
        <div className="pb-12 mb-12 border-b border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E89D16] block mb-2">
              Schedule a Guided Walk
            </span>
            <h3 className="text-2xl sm:text-4xl font-display font-bold text-[#FAF7F0] tracking-tight">
              Experience Our Oak Canopy & Studios in Person
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button
              variant="primary"
              size="lg"
              bounce
              onClick={() => onOpenAdmission()}
            >
              Apply Online Today
            </Button>
            <a
              href={schoolContent.brand.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-[#FAF7F0] font-heading font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#E89D16]" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#E89D16] text-[#152C22] font-display font-bold flex items-center justify-center text-lg">
                LO
              </div>
              <div>
                <h4 className="font-display font-bold text-xl text-[#FAF7F0]">
                  {schoolContent.brand.name}
                </h4>
                <p className="text-[10px] font-mono text-[#E89D16] uppercase tracking-widest">
                  International School
                </p>
              </div>
            </div>
            <p className="text-xs text-[#F6F1E7]/70 leading-relaxed">
              A warm, nature-rooted learning sanctuary nurturing joyful literacy, STEM curiosity, and grounded character from Nursery to Class 8.
            </p>
            <div className="text-[11px] font-mono text-[#F6F1E7]/65 space-y-1">
              <p>Affiliation: {schoolContent.brand.affiliation}</p>
              <p>Established: {schoolContent.brand.established}</p>
            </div>
          </div>

          {/* Col 2: Almanac Sections */}
          <div>
            <h5 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E89D16] mb-4">
              Explore Almanac
            </h5>
            <ul className="space-y-2.5 text-xs text-[#F6F1E7]/75">
              <li>
                <a href="#services-story" className="hover:text-[#E89D16] transition-colors">
                  01 · Eight Sanctuary Promises
                </a>
              </li>
              <li>
                <a href="#learning-journey" className="hover:text-[#E89D16] transition-colors">
                  02 · Milestone Path (Ages 3–14)
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-[#E89D16] transition-colors">
                  03 · Academic Wings & Timings
                </a>
              </li>
              <li>
                <a href="#academics-data" className="hover:text-[#E89D16] transition-colors">
                  04 · Outcomes & Ratios
                </a>
              </li>
              <li>
                <a href="#daily-routine" className="hover:text-[#E89D16] transition-colors">
                  05 · Sun-Path Daily Rhythm
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-[#E89D16] transition-colors">
                  06 · 4-Acre Campus Spaces
                </a>
              </li>
              <li>
                <a href="#play-zone" className="hover:text-[#E89D16] transition-colors">
                  07 · Interactive Montessori Table
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Wings Offered */}
          <div>
            <h5 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E89D16] mb-4">
              Academic Wings
            </h5>
            <div className="divide-y divide-white/10 text-xs">
              <div className="py-2.5">
                <strong className="text-[#FAF7F0] block font-display">Nursery</strong>
                <span className="text-[#F6F1E7]/55 text-[11px]">Age 3–4 · Sensory playway & phonics</span>
              </div>
              <div className="py-2.5">
                <strong className="text-[#FAF7F0] block font-display">Kindergarten (LKG & UKG)</strong>
                <span className="text-[#F6F1E7]/55 text-[11px]">Age 4–6 · Reading & numeracy</span>
              </div>
              <div className="py-2.5">
                <strong className="text-[#FAF7F0] block font-display">Primary (Classes 1 to 5)</strong>
                <span className="text-[#F6F1E7]/55 text-[11px]">Age 6–11 · STEM, arts & sports</span>
              </div>
              <div className="py-2.5">
                <strong className="text-[#FAF7F0] block font-display">Middle School (Classes 6 to 8)</strong>
                <span className="text-[#F6F1E7]/55 text-[11px]">Age 11–14 · Robotics & leadership</span>
              </div>
            </div>
          </div>

          {/* Col 4: Contact & Address */}
          <div className="space-y-3.5">
            <h5 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E89D16] mb-4">
              Admissions Office
            </h5>
            <div className="flex items-start gap-2.5 text-xs text-[#F6F1E7]/75">
              <MapPin className="w-4 h-4 text-[#E89D16] shrink-0 mt-0.5" />
              <span>
                {schoolContent.brand.address.street}, {schoolContent.brand.address.landmark},{' '}
                {schoolContent.brand.address.city} – {schoolContent.brand.address.pincode}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#F6F1E7]/75">
              <Phone className="w-4 h-4 text-[#2F855A] shrink-0" />
              <a href={`tel:${schoolContent.brand.contact.phone}`} className="hover:text-[#E89D16] transition-colors">
                {schoolContent.brand.contact.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#F6F1E7]/75">
              <Mail className="w-4 h-4 text-[#D15B3B] shrink-0" />
              <a href={`mailto:${schoolContent.brand.contact.email}`} className="hover:text-[#E89D16] transition-colors">
                {schoolContent.brand.contact.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#F6F1E7]/75">
              <Clock className="w-4 h-4 text-[#E89D16] shrink-0" />
              <span>{schoolContent.brand.contact.hours}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#F6F1E7]/45 gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {schoolContent.brand.fullName}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href="#admissions" className="hover:text-[#F6F1E7] transition-colors">Child Safety Policy</a>
            <span>·</span>
            <a href="#programs" className="hover:text-[#F6F1E7] transition-colors">Fee Transparency</a>
            <span>·</span>
            <a href="#academics-data" className="hover:text-[#F6F1E7] transition-colors">Mandatory Disclosure</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
