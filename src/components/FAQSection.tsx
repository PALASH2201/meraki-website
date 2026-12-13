import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
  category: 'engineering' | 'frames';
}

const faqs: FAQ[] = [
  {
    question: 'What types of hoists and cranes do you specialize in?',
    answer: 'We specialize in wire rope hoists, electric chain hoists, chain pulley blocks, single and double girder EOT cranes, jib cranes, gantry cranes, and custom lifting equipment. Our expertise spans duty cycles from light to heavy-duty applications across IS, FEM, and CMAA standards.',
    category: 'engineering',
  },
  {
    question: 'How does your VAVE consultancy achieve cost reduction?',
    answer: 'Our VAVE (Value Analysis Value Engineering) approach uses TOC and WCM principles to systematically reduce part count, optimize material grades, standardize sub-assemblies and fasteners, and improve manufacturability—typically achieving 15-30% cost reduction without compromising safety or performance.',
    category: 'engineering',
  },
  {
    question: 'What engagement models do you offer?',
    answer: 'We offer three flexible models: (1) Project-Based for specific NPD, VAVE, or design audits with defined deliverables, (2) Part-Time/Retainer for ongoing fractional Design Head guidance, and (3) Hybrid Remote + Site Visits for shop-floor reviews and prototype validation.',
    category: 'engineering',
  },
  {
    question: 'Do you provide FEM calculations and compliance documentation?',
    answer: 'Yes. We provide complete FEM structural analysis, fatigue and stress verification, compliance reviews against IS, FEM, CMAA, and other applicable standards, along with structured calculation reports suitable for customer audits and certification.',
    category: 'engineering',
  },
  {
    question: 'Can you help with engineering team training and capability building?',
    answer: 'Absolutely. We offer practical training in mechanical design fundamentals, hoist/crane engineering, hand calculations, GD&T, manufacturing drawings, BOM discipline, DFMEA, and ongoing mentoring for junior and mid-level engineers to build lasting internal capability.',
    category: 'engineering',
  },
  {
    question: 'What is the minimum order quantity for Meraki Frames?',
    answer: 'For ready-to-buy collections, there is no minimum—order a single frame. For customized individual orders, we typically start from 1 piece. For bulk corporate or hotel orders, we recommend a minimum of 10+ units to unlock volume pricing and dedicated B2B service.',
    category: 'frames',
  },
  {
    question: 'Can you customize frames with our company logo or specific quotes?',
    answer: 'Yes. Our customized orders and bulk B2B model support full personalization including custom typography, company logos, specific quotes or messages, brand color matching, and tailored finishes to align with your corporate or hotel identity.',
    category: 'frames',
  },
  {
    question: 'What is the typical lead time for bulk hotel or corporate orders?',
    answer: 'Lead time depends on order complexity and quantity. For bulk orders (25-100 units), typical turnaround is 3-4 weeks after sample approval. For large institutional projects (100+ units), we schedule phased delivery over 6-8 weeks with dedicated project coordination.',
    category: 'frames',
  },
  {
    question: 'Do you offer sample approval for hotel and corporate B2B orders?',
    answer: 'Yes. For all bulk and institutional orders, we provide physical or high-resolution digital samples for approval before full production begins. This ensures the finish, color, typography, and overall aesthetic perfectly match your brand and interior vision.',
    category: 'frames',
  },
];

interface FAQSectionProps {
  category?: 'engineering' | 'frames' | 'all';
}

export const FAQSection: React.FC<FAQSectionProps> = ({ category = 'all' }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFAQs = category === 'all' ? faqs : faqs.filter((faq) => faq.category === category);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="border-t border-[#E5DEC9] bg-[#FAF8F4] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-sm border border-[#C5A059]/40 bg-[#F2EDE3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#A6823E]">
            <HelpCircle className="h-3.5 w-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[#253439] sm:text-4xl">
            Everything You Need to Know
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#5C6B70]">
            Quick answers to common questions about our engineering consultancy and artistic gifting services.
          </p>
        </div>

        <div className="space-y-3">
          {filteredFAQs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="overflow-hidden rounded-sm border border-[#E5DEC9] bg-white transition-all"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#F2EDE3]/50"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-[#253439] text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#C5A059] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#E5DEC9] bg-[#FAF8F4]/50 px-6 py-4">
                    <p className="text-sm leading-relaxed text-[#5C6B70]">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-sm border border-[#C5A059]/40 bg-[#F2EDE3] p-6 text-center">
          <p className="text-sm font-medium text-[#253439]">
            Still have questions?{' '}
            <a
              href="/contact"
              className="font-semibold text-[#A6823E] underline hover:text-[#253439]"
            >
              Contact us directly
            </a>{' '}
            or reach out via WhatsApp for immediate assistance.
          </p>
        </div>
      </div>
    </section>
  );
};
