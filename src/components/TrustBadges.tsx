import React from 'react';
import { Award, Briefcase, GraduationCap, Target, TrendingUp, Users } from 'lucide-react';

export const TrustBadges: React.FC = () => {
  const badges = [
    {
      icon: Award,
      metric: '28+ Years',
      label: 'Design Leadership Experience',
      context: 'Functional Head – Design in Hoisting & Crane Industry',
    },
    {
      icon: Briefcase,
      metric: '100+',
      label: 'Engineering Projects',
      context: 'Hoists, Cranes, Material Handling & NPD',
    },
    {
      icon: Target,
      metric: 'TOC & WCM',
      label: 'Productivity Expertise',
      context: 'Theory of Constraints & World Class Manufacturing',
    },
    {
      icon: TrendingUp,
      metric: 'VAVE Proven',
      label: 'Cost Reduction Track Record',
      context: '15-30% typical material & fabrication savings',
    },
    {
      icon: Users,
      metric: 'Pan India',
      label: 'Service Coverage',
      context: 'Mumbai, Thane, Navi Mumbai & National Clients',
    },
    {
      icon: GraduationCap,
      metric: 'Mentoring',
      label: 'Team Development',
      context: 'Engineering capability building & knowledge transfer',
    },
  ];

  return (
    <section className="border-y border-[#E5DEC9] bg-gradient-to-br from-[#F2EDE3] via-[#FAF8F4] to-[#F2EDE3] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6823E]">
            Credentials & Proven Track Record
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#253439] sm:text-4xl">
            Built on Experience, Delivered with Excellence
          </h2>
        </div>
        
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-sm border border-[#E5DEC9] bg-white p-6 transition-all hover:border-[#C5A059] hover:shadow-md"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#C5A059]/5 transition-all group-hover:scale-150" />
                <div className="relative">
                  <Icon className="h-7 w-7 text-[#C5A059]" />
                  <div className="font-display mt-3 text-2xl font-bold text-[#253439]">
                    {badge.metric}
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-[#253439]">
                    {badge.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C6B70]">
                    {badge.context}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
