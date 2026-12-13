import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { siteConfig } from '../data/siteData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#C5A059]/30 bg-[#182327] text-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <LogoMark variant="light" />
              <div>
                <div className="font-display text-2xl font-bold tracking-[0.18em] text-[#FAF8F4]">
                  MERAKI
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059]">
                  Soul • Creativity • Precision
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#FAF8F4]/75">
              {siteConfig.altTagline}
            </p>
            <p className="text-xs italic text-[#E2CCA0]">
              “{siteConfig.meaning}”
            </p>
          </div>

          {/* Consulting Engineers Links */}
          <div>
            <h3 className="font-display text-lg font-semibold tracking-wide text-[#E2CCA0]">
              Meraki Consulting Engineers
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/75">
              <li>
                <Link to="/services" className="hover:text-[#E2CCA0] transition-colors inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3 text-[#C5A059]" /> Hoist &amp; Crane Design
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#E2CCA0] transition-colors inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3 text-[#C5A059]" /> VAVE &amp; Cost Reduction
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#E2CCA0] transition-colors inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3 text-[#C5A059]" /> NPD, TOC &amp; WCM Productivity
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#E2CCA0] transition-colors inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3 text-[#C5A059]" /> Design Audits &amp; DFMEA
                </Link>
              </li>
              <li>
                <Link to="/contact?division=consulting" className="text-[#E2CCA0] font-medium hover:underline">
                  Discuss Your Engineering Project →
                </Link>
              </li>
            </ul>
          </div>

          {/* Meraki Frames Links */}
          <div>
            <h3 className="font-display text-lg font-semibold tracking-wide text-[#E2CCA0]">
              Meraki Frames
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/75">
              <li>
                <Link to="/collections?category=Corporate+Gifting" className="hover:text-[#E2CCA0] transition-colors inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3 text-[#C5A059]" /> Corporate &amp; Recognition Gifts
                </Link>
              </li>
              <li>
                <Link to="/collections?category=Home+%26+Office" className="hover:text-[#E2CCA0] transition-colors inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3 text-[#C5A059]" /> Positive-Energy Home &amp; Office
                </Link>
              </li>
              <li>
                <Link to="/collections?category=Hotel+%26+Hospitality" className="hover:text-[#E2CCA0] transition-colors inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3 text-[#C5A059]" /> Hotel &amp; Hospitality Wall Décor
                </Link>
              </li>
              <li>
                <Link to="/collections?category=Personal+%26+Occasions" className="hover:text-[#E2CCA0] transition-colors inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3 text-[#C5A059]" /> Personalised Occasion Frames
                </Link>
              </li>
              <li>
                <Link to="/contact?division=frames" className="text-[#E2CCA0] font-medium hover:underline">
                  Request a Custom or Bulk Quote →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-lg font-semibold tracking-wide text-[#E2CCA0]">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F4]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>
                  {siteConfig.location}
                  <span className="block text-xs text-[#FAF8F4]/55">
                    Serving {siteConfig.serviceArea}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#C5A059] shrink-0" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C5A059] shrink-0" />
                <span>{siteConfig.phoneDisplay}</span>
              </li>
              <li className="pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C5A059]/60 bg-[#253439] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#E2CCA0] hover:bg-[#C5A059] hover:text-[#182327] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp &amp; Direct Enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F4]/10 pt-6 text-xs text-[#FAF8F4]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} MERAKI — Meraki Consulting Engineers &amp; Meraki Frames. All rights reserved.
          </p>
          <p>{siteConfig.gstNote}</p>
        </div>
      </div>
    </footer>
  );
};
