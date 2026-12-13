import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { siteConfig } from '../data/siteData';

const navItems = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT US', to: '/about' },
  { label: 'OUR SERVICES', to: '/services' },
  { label: 'GIFT COLLECTIONS', to: '/collections' },
  { label: 'GALLERY', to: '/gallery' },
  { label: 'CONTACT', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5DEC9] bg-[#FAF8F4]/95 backdrop-blur-md">
      {/* Subtle top strip */}
      <div className="bg-[#253439] text-[#FAF8F4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs tracking-wide sm:px-6 lg:px-8">
          <p className="truncate text-[#E2CCA0]">
            {siteConfig.tagline}
          </p>
          <div className="hidden items-center gap-4 text-[#FAF8F4]/80 sm:flex">
            <span>{siteConfig.location}</span>
            <span className="text-[#C5A059]">•</span>
            <Link to="/contact?division=consulting" className="hover:text-[#E2CCA0] transition-colors">
              Engineering Enquiry
            </Link>
            <span className="text-[#C5A059]">|</span>
            <Link to="/contact?division=frames" className="hover:text-[#E2CCA0] transition-colors">
              Frames Enquiry
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
          <LogoMark />
          <div className="leading-tight">
            <span className="font-display text-2xl font-bold tracking-[0.18em] text-[#253439] block">
              MERAKI
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A6823E] block">
              Consulting &amp; Frames
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-xs font-semibold tracking-[0.14em] transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'border-[#C5A059] text-[#253439]'
                    : 'border-transparent text-[#5C6B70] hover:text-[#253439] hover:border-[#C5A059]/40'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#253439] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] transition-all hover:bg-[#182327] border border-[#253439]"
          >
            Start an Enquiry
            <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A059]" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm border border-[#E5DEC9] p-2 text-[#253439] hover:bg-[#F2EDE3] lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5DEC9] bg-[#FAF8F4] px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-sm px-3 py-2.5 text-xs font-semibold tracking-[0.14em] ${
                    isActive
                      ? 'bg-[#253439] text-[#FAF8F4]'
                      : 'text-[#253439] hover:bg-[#F2EDE3]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#E5DEC9] pt-4">
            <Link
              to="/contact?division=consulting"
              onClick={() => setMobileOpen(false)}
              className="rounded-sm border border-[#253439] px-3 py-2 text-center text-xs font-semibold text-[#253439]"
            >
              Consulting Enquiry
            </Link>
            <Link
              to="/contact?division=frames"
              onClick={() => setMobileOpen(false)}
              className="rounded-sm bg-[#C5A059] px-3 py-2 text-center text-xs font-semibold text-[#182327]"
            >
              Frames Enquiry
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
