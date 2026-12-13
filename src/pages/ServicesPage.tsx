import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Factory,
  Clock,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { consultingData } from '../data/siteData';
import { FAQSection } from '../components/FAQSection';

export const ServicesPage: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(consultingData.services[0].id);
  const selectedService =
    consultingData.services.find((s) => s.id === activeId) ?? consultingData.services[0];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#182327] py-16 text-[#FAF8F4] sm:py-20">
        <div className="bg-blueprint-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C5A059]">
                {consultingData.divisionName} • Mechanical &amp; Material Handling Consultancy
              </p>
              <h1 className="font-display mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
                {consultingData.pageHeadline}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F4]/80 sm:text-base">
                {consultingData.aboutCopy}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact?division=consulting"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C5A059] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#182327] hover:bg-[#E2CCA0]"
                >
                  Discuss Your Project <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#consultancy-pillars"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#FAF8F4]/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] hover:border-[#C5A059]"
                >
                  Explore 8 Consultancy Pillars
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-[#C5A059]/40 bg-[#253439] shadow-2xl">
                <img
                  src="./images/hero-engineering.jpg"
                  alt="Industrial hoist and crane engineering environment"
                  className="h-64 w-full object-cover"
                />
                <div className="grid grid-cols-3 divide-x divide-[#FAF8F4]/10 border-t border-[#FAF8F4]/10 bg-[#253439] text-center">
                  <div className="p-3">
                    <div className="font-display text-xl font-bold text-[#E2CCA0]">28+ Yrs</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#FAF8F4]/65">
                      Design Leadership
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="font-display text-xl font-bold text-[#E2CCA0]">Hoists</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#FAF8F4]/65">
                      EOT &amp; Lifting
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="font-display text-xl font-bold text-[#E2CCA0]">VAVE</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#FAF8F4]/65">
                      TOC &amp; WCM
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 8 Consultancy Pillars */}
      <section id="consultancy-pillars" className="border-b border-[#E5DEC9] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
              Core Capabilities
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439] sm:text-4xl">
              Specialised Engineering &amp; Material Handling Consultancy
            </h2>
          </div>

          {/* Interactive Selector + Detail View */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              {consultingData.services.map((service) => {
                const isSelected = service.id === selectedService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className={`flex w-full items-center justify-between rounded-sm border px-4 py-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-[#253439] bg-[#253439] text-[#FAF8F4] shadow-sm'
                        : 'border-[#E5DEC9] bg-white text-[#253439] hover:border-[#C5A059] hover:bg-[#F2EDE3]/50'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-widest ${
                          isSelected ? 'text-[#C5A059]' : 'text-[#A6823E]'
                        }`}
                      >
                        {service.code}
                      </span>
                      <div className="text-sm font-semibold">{service.title}</div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#C5A059]' : 'text-[#5C6B70]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-sm border border-[#C5A059]/40 bg-white p-8 shadow-sm">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] pb-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A6823E]">
                      {selectedService.code} — Focus Area
                    </span>
                    <span className="rounded-sm bg-[#F2EDE3] px-3 py-1 text-xs font-semibold text-[#253439]">
                      {selectedService.highlight}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-3xl font-semibold text-[#253439]">
                    {selectedService.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C6B70]">
                    {selectedService.shortDesc}
                  </p>

                  <h4 className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#253439]">
                    Key Scope &amp; Deliverables
                  </h4>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {selectedService.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2.5 rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] p-3 text-xs text-[#253439]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C5A059] mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DEC9] pt-5">
                  <p className="text-xs text-[#5C6B70]">
                    Available on project, part-time or retainer basis.
                  </p>
                  <Link
                    to={`/contact?division=consulting&service=${encodeURIComponent(selectedService.title)}`}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#253439] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F4] hover:bg-[#182327]"
                  >
                    Enquire About {selectedService.code} <ArrowRight className="h-3.5 w-3.5 text-[#C5A059]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="border-b border-[#E5DEC9] bg-[#F2EDE3]/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
              Flexible Collaboration
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439] sm:text-4xl">
              Consultancy Engagement Models
            </h2>
            <p className="mt-2 text-sm text-[#5C6B70]">
              Structured around your organisation’s engineering capacity, urgency and shop-floor needs.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {consultingData.engagementModels.map((model, idx) => {
              const Icons = [Wrench, Clock, ShieldAlert];
              const Icon = Icons[idx % Icons.length];
              return (
                <div
                  key={model.title}
                  className="rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] p-7"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-[#C5A059]" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#A6823E] border border-[#C5A059]/40 px-2 py-0.5 rounded-sm">
                      {model.tag}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#253439]">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C6B70]">{model.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries Served & 5-Step Approach */}
      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Industries */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
                Industries Served
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439]">
                Industrial Sectors We Partner With
              </h2>
              <div className="mt-6 space-y-3">
                {consultingData.industries.map((ind) => (
                  <div
                    key={ind.name}
                    className="flex items-start gap-3 rounded-sm border border-[#E5DEC9] bg-white p-4"
                  >
                    <Factory className="h-5 w-5 shrink-0 text-[#C5A059] mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#253439]">{ind.name}</h3>
                      <p className="mt-1 text-xs text-[#5C6B70]">{ind.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5-Step Approach */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
                Our Methodology
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439]">
                5-Step Practical Engineering Approach
              </h2>
              <div className="mt-6 space-y-4">
                {consultingData.approach.map((step) => (
                  <div
                    key={step.step}
                    className="flex items-start gap-4 rounded-sm border border-[#E5DEC9] bg-[#F2EDE3]/50 p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#253439] font-mono text-sm font-bold text-[#E2CCA0]">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#253439]">{step.title}</h3>
                      <p className="mt-1 text-sm text-[#5C6B70]">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-sm bg-[#253439] p-8 text-[#FAF8F4] sm:flex-row sm:p-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5A059]">
                Start a Technical Conversation
              </p>
              <h3 className="font-display mt-1 text-2xl font-semibold sm:text-3xl">
                {consultingData.ctaLine}
              </h3>
            </div>
            <Link
              to="/contact?division=consulting"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#C5A059] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#182327] hover:bg-[#E2CCA0]"
            >
              Discuss Your Project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FAQSection category="engineering" />
    </div>
  );
};
