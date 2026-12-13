import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  PackageCheck,
  Palette,
  Building,
  Gift,
} from 'lucide-react';
import { framesData } from '../data/siteData';
import { FAQSection } from '../components/FAQSection';

const categories = [
  'All',
  'Corporate Gifting',
  'Home & Office',
  'Hotel & Hospitality',
  'Personal & Occasions',
] as const;

export const CollectionsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    if (initialCategory && categories.includes(initialCategory as (typeof categories)[number])) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredProducts =
    selectedCategory === 'All'
      ? framesData.catalog
      : framesData.catalog.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gallery-glow border-b border-[#E5DEC9] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A6823E]">
                {framesData.divisionName} • Purposeful Positive-Energy Art
              </p>
              <h1 className="font-display mt-3 text-4xl font-semibold leading-tight text-[#253439] sm:text-5xl">
                {framesData.pageHeadline}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#5C6B70] sm:text-base">
                {framesData.aboutCopy}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#catalogue"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#253439] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F4] hover:bg-[#182327]"
                >
                  Explore Gift Collections <ArrowRight className="h-4 w-4 text-[#C5A059]" />
                </a>
                <Link
                  to="/contact?division=frames"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C5A059] bg-[#F2EDE3] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#253439] hover:bg-[#C5A059] hover:text-[#182327]"
                >
                  Request a Custom Gift
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#C5A059]/40 bg-white shadow-xl">
                <img
                  src="./images/hero-frames.jpg"
                  alt="Curated minimalist wall frames in champagne gold and matte black finishes"
                  className="h-72 w-full object-cover sm:h-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Frame Styles */}
      <section className="border-b border-[#E5DEC9] bg-[#F2EDE3]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {framesData.frameStyles.map((style) => (
              <div
                key={style.title}
                className="rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] p-6"
              >
                <Sparkles className="h-5 w-5 text-[#C5A059]" />
                <h2 className="font-display mt-3 text-xl font-semibold text-[#253439]">
                  {style.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#5C6B70]">{style.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Curated Catalogue */}
      <section id="catalogue" className="border-b border-[#E5DEC9] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
                Curated Product Catalogue
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439] sm:text-4xl">
                Ready-to-Buy, Customised &amp; Bulk Editions
              </h2>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Collection Categories">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-[#253439] text-[#FAF8F4]'
                        : 'border border-[#E5DEC9] bg-white text-[#5C6B70] hover:border-[#C5A059] hover:text-[#253439]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between overflow-hidden rounded-sm border border-[#E5DEC9] bg-white shadow-xs transition-all hover:border-[#C5A059]"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-sm bg-[#253439]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#E2CCA0]">
                      {product.purchasingModel}
                    </span>
                    <span className="absolute top-3 right-3 rounded-sm bg-[#FAF8F4]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#253439] border border-[#C5A059]/50">
                      {product.style}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A6823E]">
                      {product.category}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold text-[#253439]">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C6B70]">
                      <strong className="text-[#253439]">Purpose:</strong> {product.purpose}
                    </p>
                    <p className="mt-1 text-xs text-[#5C6B70]">
                      <strong className="text-[#253439]">Finish:</strong> {product.finish}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#E5DEC9] bg-[#FAF8F4]/70 px-6 py-4">
                  <span className="font-mono text-xs font-semibold text-[#253439]">
                    {product.priceIndicator}
                  </span>
                  <Link
                    to={`/contact?division=frames&product=${encodeURIComponent(product.title)}&giftingType=${encodeURIComponent(product.category)}`}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#A6823E] hover:text-[#253439]"
                  >
                    Enquire <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Purchasing Models & B2B Hospitality Considerations */}
      <section className="border-b border-[#E5DEC9] bg-[#253439] py-16 text-[#FAF8F4] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5A059]">
              How You Can Order
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-4xl">
              Three Flexible Purchasing Models
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {framesData.purchasingModels.map((pm, idx) => {
              const Icons = [Gift, Palette, Building];
              const Icon = Icons[idx % Icons.length];
              return (
                <div
                  key={pm.number}
                  className="rounded-sm border border-[#C5A059]/35 bg-[#182327] p-7"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-[#C5A059]" />
                    <span className="font-mono text-xs text-[#E2CCA0]">{pm.badge}</span>
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#FAF8F4]">
                    {pm.number}. {pm.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF8F4]/75">{pm.desc}</p>
                </div>
              );
            })}
          </div>

          {/* B2B Service Considerations */}
          <div className="mt-10 rounded-sm border border-[#C5A059]/40 bg-[#FAF8F4]/5 p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E2CCA0]">
                  <PackageCheck className="h-4 w-4 text-[#C5A059]" />
                  Corporate &amp; Hotel B2B Fulfilment
                </div>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#FAF8F4]">
                  Dedicated B2B Service Standards
                </h3>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {framesData.b2bConsiderations.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-[#FAF8F4]/85">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C5A059] mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Full Occasion & Context Directory */}
      <section className="bg-[#F2EDE3]/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-center text-3xl font-semibold text-[#253439] sm:text-4xl">
            Purposeful Gifting Across Every Space &amp; Milestone
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {framesData.contexts.map((ctx) => (
              <div
                key={ctx.title}
                className="rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] p-7"
              >
                <h3 className="font-display text-2xl font-semibold text-[#253439]">
                  {ctx.title}
                </h3>
                <p className="text-xs font-medium text-[#A6823E]">{ctx.subtitle}</p>
                <ul className="mt-4 space-y-2 text-sm text-[#5C6B70]">
                  {ctx.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C5A059] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection category="frames" />
    </div>
  );
};
