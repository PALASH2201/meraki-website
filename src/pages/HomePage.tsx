import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cog,
  Frame,
  ShieldCheck,
  TrendingDown,
  Layers,
  Sparkles,
  CheckCircle2,
  Building2,
  Compass,
} from 'lucide-react';
import { siteConfig, consultingData, framesData, galleryItems } from '../data/siteData';
import { TrustBadges } from '../components/TrustBadges';
import { TestimonialsSection } from '../components/TestimonialsSection';

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* 1. HERO AREA: MERAKI – Excellence in Engineering. Art in Every Frame. */}
      <section className="relative overflow-hidden bg-[#182327] text-[#FAF8F4]">
        <div className="bg-blueprint-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/40 bg-[#253439]/80 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E2CCA0]">
              Thane • Mumbai • Pan India
            </span>
            <h1 className="font-display mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#FAF8F4] sm:text-5xl lg:text-6xl">
              Excellence in Engineering.{' '}
              <span className="italic text-[#E2CCA0]">Art in Every Frame.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#FAF8F4]/80 sm:text-lg">
              One purposeful house with two distinct divisions—combining 28+ years of industrial
              mechanical design &amp; hoist/crane mastery with soulful, positive-energy artistic
              gifting.
            </p>
          </div>

          {/* 2. TWO PROMINENT DIVISION PANELS */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Panel 1: Meraki Consulting Engineers */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#C5A059]/30 bg-[#253439] shadow-xl">
              <div className="relative h-60 overflow-hidden sm:h-64">
                <img
                  src="./images/hero-engineering.jpg"
                  alt="Overhead EOT crane and wire rope hoist inside a modern manufacturing hall"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#253439] via-[#253439]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#182327]/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#E2CCA0] border border-[#C5A059]/40">
                    <Cog className="h-3.5 w-3.5 text-[#C5A059]" />
                    B2B Industrial Consultancy
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                    Division 01 • 28+ Years Experience
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-semibold text-[#FAF8F4]">
                    {consultingData.divisionName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#E2CCA0]">
                    {consultingData.homeHeading}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/75">
                    {consultingData.homeCopy}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C5A059] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#182327] transition-colors hover:bg-[#E2CCA0]"
                  >
                    Explore Engineering Services
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/contact?division=consulting"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#FAF8F4]/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:border-[#C5A059] hover:text-[#E2CCA0]"
                  >
                    Discuss Your Project
                  </Link>
                </div>
              </div>
            </article>

            {/* Panel 2: Meraki Frames */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#C5A059]/40 bg-[#FAF8F4] text-[#253439] shadow-xl">
              <div className="relative h-60 overflow-hidden sm:h-64">
                <img
                  src="./images/hero-frames.jpg"
                  alt="Curated champagne gold and charcoal wall art frames in a sunlit luxury interior"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F4] via-[#FAF8F4]/25 to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#FAF8F4]/95 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#253439] border border-[#C5A059]/60">
                    <Frame className="h-3.5 w-3.5 text-[#A6823E]" />
                    Purposeful Positive-Energy Frames
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A6823E]">
                    Division 02 • Corporate, Home &amp; Hotel
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439]">
                    {framesData.divisionName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#A6823E]">
                    {framesData.homeHeading}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C6B70]">
                    {framesData.homeCopy}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/collections"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#253439] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:bg-[#182327]"
                  >
                    Explore Gift Collections
                    <ArrowRight className="h-3.5 w-3.5 text-[#C5A059]" />
                  </Link>
                  <Link
                    to="/contact?division=frames"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#253439]/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#253439] transition-colors hover:border-[#C5A059] hover:bg-[#F2EDE3]"
                  >
                    Request a Custom Gift
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3A. CONSULTING ENGINEERS OVERVIEW */}
      <TrustBadges />

      <section className="border-b border-[#E5DEC9] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
                Meraki Consulting Engineers
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439] sm:text-4xl">
                {consultingData.homeSubheading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C6B70]">
                Led by a Mechanical Design specialist with 28+ years of experience—including
                Functional Head – Design in the hoisting and crane industry—we help engineering
                organisations reduce design errors, accelerate product development, improve product
                reliability and achieve measurable cost reduction.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-sm border border-[#E5DEC9] bg-[#F2EDE3]/60 p-4">
                  <div className="font-display text-3xl font-bold text-[#253439]">28+</div>
                  <div className="mt-1 text-xs font-medium text-[#5C6B70]">
                    Years in Machine, Hoist &amp; Crane Design
                  </div>
                </div>
                <div className="rounded-sm border border-[#E5DEC9] bg-[#F2EDE3]/60 p-4">
                  <div className="font-display text-3xl font-bold text-[#253439]">TOC &amp; WCM</div>
                  <div className="mt-1 text-xs font-medium text-[#5C6B70]">
                    Engineering Productivity &amp; VAVE Focus
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#253439] hover:text-[#A6823E] transition-colors"
                >
                  View All 8 Consultancy Pillars <ArrowRight className="h-4 w-4 text-[#C5A059]" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: Cog,
                  title: 'Hoist & Crane Design',
                  desc: 'Wire rope hoists, electric chain hoists, chain pulley blocks, EOT cranes & lifting equipment.',
                },
                {
                  icon: TrendingDown,
                  title: 'VAVE & Cost Reduction',
                  desc: 'Design simplification, material optimisation, component standardisation & lower manufacturing cost.',
                },
                {
                  icon: Layers,
                  title: 'NPD & Mechanical Design',
                  desc: 'Concept-to-launch product development, calculations, drawings, BOMs & prototype validation.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Engineering Systems & Audits',
                  desc: 'TOC & WCM productivity, DFMEA, FEM compliance, failure analysis & engineer mentoring.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-sm border border-[#E5DEC9] bg-white p-6 shadow-xs transition-all hover:border-[#C5A059]"
                >
                  <item.icon className="h-6 w-6 text-[#C5A059]" />
                  <h3 className="font-display mt-4 text-xl font-semibold text-[#253439]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C6B70]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3B. MERAKI FRAMES OVERVIEW */}
      <section className="bg-gallery-glow border-b border-[#E5DEC9] bg-[#F2EDE3]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
                Meraki Frames
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439] sm:text-4xl">
                {framesData.homeSubheading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C6B70]">
                Unique, purposeful photo frames infused with positive energy—crafted for homes,
                executive offices, boutique hotels and meaningful corporate &amp; personal occasions.
              </p>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 self-start rounded-sm bg-[#253439] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F4] hover:bg-[#182327] md:self-auto"
            >
              Browse Collections <ArrowRight className="h-3.5 w-3.5 text-[#C5A059]" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {framesData.contexts.map((ctx) => (
              <div
                key={ctx.title}
                className="flex flex-col justify-between rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] p-6 transition-all hover:border-[#C5A059]"
              >
                <div>
                  <Sparkles className="h-5 w-5 text-[#C5A059]" />
                  <h3 className="font-display mt-3 text-2xl font-semibold text-[#253439]">
                    {ctx.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#A6823E]">{ctx.subtitle}</p>
                  <ul className="mt-4 space-y-2 text-xs text-[#5C6B70]">
                    {ctx.items.slice(0, 3).map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C5A059] mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={`/collections?category=${encodeURIComponent(
                    ctx.title.includes('Corporate')
                      ? 'Corporate Gifting'
                      : ctx.title.includes('Home')
                      ? 'Home & Office'
                      : ctx.title.includes('Hotel')
                      ? 'Hotel & Hospitality'
                      : 'Personal & Occasions'
                  )}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#253439] hover:text-[#A6823E]"
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT MERAKI BRAND STORY */}
      <section className="bg-[#253439] py-16 text-[#FAF8F4] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Compass className="mx-auto h-8 w-8 text-[#C5A059]" />
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.24em] text-[#E2CCA0]">
            The Meraki Philosophy
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
            “{siteConfig.meaning}”
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#FAF8F4]/80">
            {siteConfig.brandStory}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-sm border border-[#C5A059] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2CCA0] hover:bg-[#C5A059] hover:text-[#182327] transition-colors"
            >
              Read Our Full Story <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. GALLERY / SELECTED PROJECTS & PRODUCTS PREVIEW */}
      <TestimonialsSection />

      <section className="border-b border-[#E5DEC9] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
                Selected Highlights
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439] sm:text-4xl">
                Engineering Craft &amp; Curated Frames
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#253439] hover:text-[#A6823E]"
            >
              Open Full Gallery <ArrowRight className="h-4 w-4 text-[#C5A059]" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryItems.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-sm border border-[#E5DEC9] bg-white shadow-xs"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded-sm px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      item.division === 'Engineering'
                        ? 'bg-[#253439] text-[#E2CCA0]'
                        : 'bg-[#FAF8F4] text-[#253439] border border-[#C5A059]'
                    }`}
                  >
                    {item.division}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A6823E]">
                    {item.subtitle}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-[#253439]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C6B70]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SEPARATE ENQUIRY CALLS-TO-ACTION */}
      <section className="bg-[#F2EDE3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-sm border border-[#253439]/20 bg-[#253439] p-8 text-[#FAF8F4]">
              <div>
                <Building2 className="h-6 w-6 text-[#C5A059]" />
                <h3 className="font-display mt-4 text-2xl font-semibold">
                  Need a Hoist, Crane or Mechanical Design Partner?
                </h3>
                <p className="mt-2 text-sm text-[#FAF8F4]/75">
                  Explore part-time, project-based or retainer engineering consultancy for NPD,
                  VAVE, design audits and team mentoring.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/contact?division=consulting"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C5A059] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#182327] hover:bg-[#E2CCA0]"
                >
                  Engineering Project Enquiry <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-[#C5A059]/40 bg-[#FAF8F4] p-8 text-[#253439]">
              <div>
                <Frame className="h-6 w-6 text-[#A6823E]" />
                <h3 className="font-display mt-4 text-2xl font-semibold">
                  Planning Corporate Gifts, Hotel Décor or Personalised Frames?
                </h3>
                <p className="mt-2 text-sm text-[#5C6B70]">
                  Order ready-to-buy editions, request bespoke personalisation, or schedule B2B
                  bulk samples and volume quotations.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/contact?division=frames"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#253439] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F4] hover:bg-[#182327]"
                >
                  Meraki Frames Enquiry <ArrowRight className="h-3.5 w-3.5 text-[#C5A059]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
