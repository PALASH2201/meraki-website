import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { siteConfig } from '../data/siteData';

export const WhatsAppButton: React.FC = () => {
  const [showOptions, setShowOptions] = useState(false);

  const whatsappMessages = {
    engineering: encodeURIComponent(
      `Hello Meraki Consulting Engineers,\n\nI would like to discuss engineering consultancy for:\n\n[ Briefly describe your requirement ]\n\nName:\nCompany:\nPhone:\n\nThank you.`
    ),
    frames: encodeURIComponent(
      `Hello Meraki Frames,\n\nI am interested in:\n\n[ Corporate Gifts / Home Décor / Hotel Gifting / Personal Occasion ]\n\nQuantity:\nBudget:\n\nName:\nPhone:\n\nThank you.`
    ),
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Quick options panel */}
        {showOptions && (
          <div className="animate-slide-up rounded-sm border border-[#E5DEC9] bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#253439]">
                Quick WhatsApp Enquiry
              </span>
              <button
                onClick={() => setShowOptions(false)}
                className="text-[#5C6B70] hover:text-[#253439]"
                aria-label="Close WhatsApp options"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessages.engineering}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-sm border border-[#253439] bg-[#253439] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#182327]"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A059]" />
                Engineering Consultancy
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessages.frames}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-sm border border-[#C5A059] bg-[#C5A059] px-4 py-2.5 text-xs font-semibold text-[#182327] transition-colors hover:bg-[#E2CCA0]"
              >
                <MessageCircle className="h-4 w-4" />
                Meraki Frames Gifting
              </a>
            </div>
          </div>
        )}

        {/* Main floating button */}
        <button
          onClick={() => setShowOptions(!showOptions)}
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-2xl transition-all hover:scale-110 hover:shadow-3xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
          aria-label="Open WhatsApp enquiry options"
        >
          {showOptions ? (
            <X className="h-6 w-6 text-white" />
          ) : (
            <MessageCircle className="h-6 w-6 text-white animate-pulse group-hover:animate-none" />
          )}
        </button>
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </>
  );
};
