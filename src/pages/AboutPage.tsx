import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Compass, Target, Sparkles, ArrowRight, MapPin } from 'lucide-react';
import { siteConfig, consultingData, framesData } from '../data/siteData';

export const AboutPage: React.FC = () => {
  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#182327] py-16 text-[#FAF8F4] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#C5A059]">
            About MERAKI
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">
            {siteConfig.altTagline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF8F4]/80">
            {siteConfig.brandStory}
          </p>
        </div>
      </section>

      {/* Meaning & Dual Philosophy */}
      <section className="border-b border-[#E5DEC9] bg-[#FAF8F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#C5A059]/40 bg-[#F2EDE3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#A6823E]">
                <Compass className="h-3.5 w-3.5" /> Etymology &amp; Ethos
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#253439] sm:text-4xl">
                Meaning of Meraki: <span className="italic text-[#A6823E]">“{siteConfig.meaning}”</span>
              </h2>
              <p className="text-sm leading-relaxed text-[#5C6B70]">
                From the precision of an EOT crane girder calculation to the warmth of a
                positive-energy frame gifted on a milestone day, both divisions of MERAKI share one
                unwavering discipline: thoughtful design, honest craftsmanship and measurable
                meaning for the people who experience our work.
              </p>
              <div className="flex items-start gap-3 rounded-sm border border-[#E5DEC9] bg-white p-4">
                <MapPin className="h-5 w-5 shrink-0 text-[#C5A059] mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#253439]">Rooted in Thane, Maharashtra</h3>
                  <p className="mt-1 text-xs text-[#5C6B70]">
                    Serving industrial manufacturers and corporate/hospitality clients across{' '}
                    {siteConfig.serviceArea}.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-sm border border-[#E5DEC9] bg-[#253439] p-6 text-[#FAF8F4]">
                <Award className="h-6 w-6 text-[#C5A059]" />
                <h3 className="font-display mt-4 text-2xl font-semibold">
                  {consultingData.divisionName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#FAF8F4]/75">
                  Industrial B2B engineering consultancy anchored by 28+ years of hands-on leadership
                  in machine design, material handling equipment, hoists and cranes.
                </p>
                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E2CCA0] hover:underline"
                >
                  Engineering Services <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-sm border border-[#C5A059]/40 bg-[#F2EDE3] p-6 text-[#253439]">
                <Sparkles className="h-6 w-6 text-[#A6823E]" />
                <h3 className="font-display mt-4 text-2xl font-semibold">
                  {framesData.divisionName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C6B70]">
                  Artistic, purposeful photo frames with positive energy designed for homes,
                  offices, boutique hotels and corporate/occasion gifting.
                </p>
                <Link
                  to="/collections"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#253439] hover:text-[#A6823E]"
                >
                  Gift Collections <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principal Consultant Credentials */}
      <section className="bg-[#F2EDE3]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-[#C5A059]/40 bg-white shadow-md">
                <img
                  src="./images/engineering-cad.jpg"
                  alt="Mechanical engineering blueprints, gears and precision calipers"
                  className="h-72 w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
                Leadership &amp; Industrial Pedigree
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#253439] sm:text-4xl">
                28+ Years as a Mechanical Design Leader &amp; Functional Head – Design
              </h2>
              <p className="text-sm leading-relaxed text-[#5C6B70]">
                {consultingData.aboutCopy}
              </p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Target className="h-5 w-5 shrink-0 text-[#C5A059] mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#253439]">Practical Outcomes</h4>
                    <p className="text-xs text-[#5C6B70]">
                      Reduce design errors, shorten NPD cycles, boost reliability &amp; cut unit
                      costs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 shrink-0 text-[#C5A059] mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#253439]">Flexible Engagement</h4>
                    <p className="text-xs text-[#5C6B70]">
                      Part-time, project-based or retainer models—remotely or with periodic site
                      visits.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
