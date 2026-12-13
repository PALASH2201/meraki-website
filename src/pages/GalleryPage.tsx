import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { galleryItems, GalleryItem } from '../data/siteData';

const filters = ['All', 'Engineering', 'Frames'] as const;

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.division === filter);

  return (
    <div>
      <section className="bg-[#182327] py-16 text-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C5A059]">
            Portfolio &amp; Visual Showcase
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-5xl">
            Engineering Expertise &amp; Artistic Frame Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF8F4]/75">
            Representative industrial engineering disciplines alongside curated positive-energy
            frames for corporate spaces, homes and hospitality interiors. Note: client-specific
            engineering case photographs can be added subject to NDA approval.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DEC9] pb-6">
            <div className="flex gap-2" role="tablist" aria-label="Gallery Division Filter">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    filter === f
                      ? 'bg-[#253439] text-[#FAF8F4]'
                      : 'border border-[#E5DEC9] bg-white text-[#5C6B70] hover:border-[#C5A059]'
                  }`}
                >
                  {f === 'All' ? 'All Divisions' : f}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#5C6B70]">
              Showing {visibleItems.length} curated showcase items
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer overflow-hidden rounded-sm border border-[#E5DEC9] bg-white shadow-xs transition-all hover:border-[#C5A059]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                  <h2 className="font-display mt-1 text-xl font-semibold text-[#253439]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C6B70]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm bg-[#F2EDE3] px-2 py-0.5 font-mono text-[10px] text-[#253439]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#182327]/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-2xl overflow-hidden rounded-sm border border-[#C5A059]/40 bg-[#FAF8F4] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close detail preview"
              className="absolute top-3 right-3 z-10 rounded-sm bg-[#253439]/90 p-1.5 text-[#FAF8F4] hover:bg-[#182327]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selectedItem.image}
              alt={selectedItem.title}
              className="h-72 w-full object-cover sm:h-80"
            />
            <div className="p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-widest text-[#A6823E]">
                {selectedItem.division} • {selectedItem.subtitle}
              </span>
              <h3 className="font-display mt-2 text-3xl font-semibold text-[#253439]">
                {selectedItem.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C6B70]">
                {selectedItem.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DEC9] pt-5">
                <div className="flex flex-wrap gap-2">
                  {selectedItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-[#F2EDE3] px-2.5 py-1 font-mono text-[11px] text-[#253439]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  to={
                    selectedItem.division === 'Engineering'
                      ? '/contact?division=consulting'
                      : '/contact?division=frames'
                  }
                  className="inline-flex items-center gap-2 rounded-sm bg-[#253439] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FAF8F4]"
                >
                  Make an Enquiry <ArrowRight className="h-3.5 w-3.5 text-[#C5A059]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
