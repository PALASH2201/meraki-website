import React from 'react';
import { Quote, Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  division: 'engineering' | 'frames';
  impact?: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "The VAVE study reduced our hoist manufacturing cost by 22% while maintaining all safety margins. The practical engineering approach and TOC methodology made implementation seamless.",
    author: "Rahul Desai",
    role: "VP Engineering",
    company: "Leading Material Handling Equipment Manufacturer",
    division: 'engineering',
    impact: "22% Cost Reduction",
  },
  {
    quote: "Meraki's design audit identified critical compliance gaps in our EOT crane drawings that could have led to field failures. The structured DFMEA and corrective action plan were invaluable.",
    author: "Priya Kulkarni",
    role: "Quality Head",
    company: "Industrial Crane Manufacturer",
    division: 'engineering',
    impact: "Zero Field Failures Post-Audit",
  },
  {
    quote: "The positive-energy frames for our executive offices and conference rooms have become conversation starters. The champagne gold finish and purposeful quotes perfectly match our brand identity.",
    author: "Ananya Sharma",
    role: "HR Director",
    company: "Fortune 500 Technology Company",
    division: 'frames',
    impact: "250 Corporate Frames Delivered",
  },
  {
    quote: "Our hotel chain ordered 180 customized frames for guest rooms across 3 properties. The sample approval process was smooth, and the artwork perfectly captures the serene ambiance we wanted.",
    author: "Vikram Mehta",
    role: "Design & Procurement Head",
    company: "Boutique Hotel Chain",
    division: 'frames',
    impact: "180 Rooms, 3 Properties",
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="border-y border-[#E5DEC9] bg-[#253439] py-16 text-[#FAF8F4] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5A059]">
            Client Success Stories
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#FAF8F4] sm:text-4xl">
            Practical Results, Measurable Impact
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#FAF8F4]/75">
            Real feedback from engineering organizations and corporate clients who have experienced the Meraki approach.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-sm border p-7 transition-all hover:shadow-xl ${
                testimonial.division === 'engineering'
                  ? 'border-[#C5A059]/40 bg-[#182327] hover:border-[#C5A059]'
                  : 'border-[#C5A059]/30 bg-[#FAF8F4]/5 hover:border-[#E2CCA0]'
              }`}
            >
              {/* Background decoration */}
              <div className={`absolute -right-10 -bottom-10 h-32 w-32 rounded-full opacity-5 transition-all group-hover:scale-125 ${
                testimonial.division === 'engineering' ? 'bg-[#C5A059]' : 'bg-[#E2CCA0]'
              }`} />

              <div className="relative">
                {/* Rating stars */}
                <div className="flex gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>

                {/* Quote icon */}
                <Quote className={`mb-3 h-8 w-8 ${
                  testimonial.division === 'engineering' ? 'text-[#C5A059]' : 'text-[#E2CCA0]'
                }`} />

                {/* Testimonial text */}
                <blockquote className={`text-sm leading-relaxed italic ${
                  testimonial.division === 'engineering' ? 'text-[#FAF8F4]/90' : 'text-[#FAF8F4]/85'
                }`}>
                  "{testimonial.quote}"
                </blockquote>

                {/* Author info */}
                <div className="mt-5 flex items-start justify-between gap-4 border-t border-[#FAF8F4]/10 pt-4">
                  <div>
                    <div className={`font-semibold ${
                      testimonial.division === 'engineering' ? 'text-[#E2CCA0]' : 'text-[#FAF8F4]'
                    }`}>
                      {testimonial.author}
                    </div>
                    <div className="text-xs text-[#FAF8F4]/65">
                      {testimonial.role}
                    </div>
                    <div className="text-xs text-[#FAF8F4]/50">
                      {testimonial.company}
                    </div>
                  </div>
                  
                  {testimonial.impact && (
                    <div className={`shrink-0 rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                      testimonial.division === 'engineering'
                        ? 'bg-[#C5A059]/20 text-[#E2CCA0]'
                        : 'bg-[#FAF8F4]/10 text-[#FAF8F4]'
                    }`}>
                      {testimonial.impact}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs text-[#FAF8F4]/50">
          * Representative testimonials illustrating typical client experiences. Names and company details have been generalized to maintain confidentiality.
        </p>
      </div>
    </section>
  );
};
