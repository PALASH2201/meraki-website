import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  Cog,
  Frame,
  Send,
} from 'lucide-react';
import { siteConfig, consultingData } from '../data/siteData';

type DivisionTab = 'consulting' | 'frames';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<DivisionTab>('consulting');
  const [submittedSummary, setSubmittedSummary] = useState<{
    division: DivisionTab;
    whatsappText: string;
    emailSubject: string;
    emailBody: string;
  } | null>(null);

  // Consulting form state (from Workbook Enquiry Forms sheet)
  const [consultingForm, setConsultingForm] = useState({
    nameAndOrg: '',
    email: '',
    phone: '',
    industry: consultingData.industries[0].name,
    requirement: consultingData.services[0].title,
    engagementType: 'Project-Based Consultancy',
    description: '',
  });

  // Frames form state (from Workbook Enquiry Forms sheet)
  const [framesForm, setFramesForm] = useState({
    nameAndOrg: '',
    email: '',
    phone: '',
    giftingType: 'Corporate Gifting',
    purchasingModel: 'Customised Order',
    quantity: '10–25 units',
    budgetPerGift: '₹1,000 – ₹2,500',
    personalisation: '',
  });

  useEffect(() => {
    const divParam = searchParams.get('division');
    if (divParam === 'frames') {
      setActiveTab('frames');
    } else if (divParam === 'consulting') {
      setActiveTab('consulting');
    }

    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setConsultingForm((prev) => ({ ...prev, requirement: serviceParam }));
    }

    const giftingParam = searchParams.get('giftingType');
    const productParam = searchParams.get('product');
    if (giftingParam || productParam) {
      setFramesForm((prev) => ({
        ...prev,
        giftingType: giftingParam || prev.giftingType,
        personalisation: productParam
          ? `Interested in "${productParam}". ` + prev.personalisation
          : prev.personalisation,
      }));
    }
  }, [searchParams]);

  const handleConsultingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `*MERAKI CONSULTING ENGINEERS – ENQUIRY*`,
      `Name & Organisation: ${consultingForm.nameAndOrg}`,
      `Email: ${consultingForm.email}`,
      `Phone: ${consultingForm.phone}`,
      `Industry: ${consultingForm.industry}`,
      `Consultancy Requirement: ${consultingForm.requirement}`,
      `Engagement Model: ${consultingForm.engagementType}`,
      `Project Description: ${consultingForm.description}`,
    ];
    const text = lines.join('\n');
    setSubmittedSummary({
      division: 'consulting',
      whatsappText: text,
      emailSubject: `Engineering Consultancy Enquiry – ${consultingForm.nameAndOrg}`,
      emailBody: text,
    });
  };

  const handleFramesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `*MERAKI FRAMES – GIFTING & DÉCOR ENQUIRY*`,
      `Name & Organisation: ${framesForm.nameAndOrg}`,
      `Email: ${framesForm.email}`,
      `Phone: ${framesForm.phone}`,
      `Type of Gifting: ${framesForm.giftingType}`,
      `Order Type: ${framesForm.purchasingModel}`,
      `Quantity Required: ${framesForm.quantity}`,
      `Budget per Gift: ${framesForm.budgetPerGift}`,
      `Personalisation Requirements: ${framesForm.personalisation || 'Standard / To discuss'}`,
    ];
    const text = lines.join('\n');
    setSubmittedSummary({
      division: 'frames',
      whatsappText: text,
      emailSubject: `Meraki Frames Enquiry – ${framesForm.giftingType} (${framesForm.nameAndOrg})`,
      emailBody: text,
    });
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#182327] py-16 text-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C5A059]">
            Contact &amp; Dedicated Enquiry Pathways
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-5xl">
            Let’s Build or Frame Something Meaningful
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF8F4]/80">
            Select the dedicated pathway below for either industrial engineering consultancy or
            purposeful Meraki Frames gifting &amp; décor.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Contact Info */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-sm border border-[#E5DEC9] bg-white p-6 shadow-xs">
                <h2 className="font-display text-2xl font-semibold text-[#253439]">
                  Direct Contact Details
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-[#5C6B70]">
                  <li className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-[#C5A059] mt-0.5" />
                    <div>
                      <strong className="block text-[#253439]">Business Location</strong>
                      <span>{siteConfig.location}</span>
                      <span className="block text-xs text-[#5C6B70]/80 mt-0.5">
                        Target Markets: {siteConfig.serviceArea}
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#C5A059] mt-0.5" />
                    <div>
                      <strong className="block text-[#253439]">Email</strong>
                      <span>{siteConfig.email}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#C5A059] mt-0.5" />
                    <div>
                      <strong className="block text-[#253439]">Mobile / WhatsApp</strong>
                      <span>{siteConfig.phoneDisplay}</span>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 rounded-sm border border-[#E5DEC9] bg-[#F2EDE3]/70 p-3.5 text-xs text-[#5C6B70]">
                  <strong className="text-[#253439]">Registration &amp; Launch Note:</strong>{' '}
                  {siteConfig.statusNote} {siteConfig.gstNote}
                </div>
              </div>

              <div className="rounded-sm bg-[#253439] p-6 text-[#FAF8F4]">
                <h3 className="font-display text-xl font-semibold text-[#E2CCA0]">
                  Quick WhatsApp Pathway
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#FAF8F4]/75">
                  Fill either form on the right to generate a structured WhatsApp brief or email
                  draft ready to send in one click.
                </p>
              </div>
            </aside>

            {/* Right Column: Dual Pathway Forms */}
            <div className="lg:col-span-8">
              {/* Division Switcher */}
              <div
                className="grid grid-cols-2 gap-3 rounded-sm border border-[#E5DEC9] bg-[#F2EDE3] p-1.5"
                role="tablist"
                aria-label="Select Enquiry Division"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'consulting'}
                  onClick={() => {
                    setActiveTab('consulting');
                    setSubmittedSummary(null);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'consulting'
                      ? 'bg-[#253439] text-[#FAF8F4] shadow-sm'
                      : 'text-[#5C6B70] hover:text-[#253439]'
                  }`}
                >
                  <Cog className="h-4 w-4 text-[#C5A059]" />
                  Engineering Consultancy
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'frames'}
                  onClick={() => {
                    setActiveTab('frames');
                    setSubmittedSummary(null);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'frames'
                      ? 'bg-[#253439] text-[#FAF8F4] shadow-sm'
                      : 'text-[#5C6B70] hover:text-[#253439]'
                  }`}
                >
                  <Frame className="h-4 w-4 text-[#C5A059]" />
                  Meraki Frames Gifting
                </button>
              </div>

              {/* Submitted Confirmation Panel */}
              {submittedSummary ? (
                <div className="mt-6 rounded-sm border border-[#C5A059] bg-white p-8 shadow-sm">
                  <div className="flex items-center gap-3 text-[#253439]">
                    <CheckCircle2 className="h-7 w-7 text-[#C5A059]" />
                    <h3 className="font-display text-2xl font-semibold">
                      Enquiry Brief Prepared
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-[#5C6B70]">
                    Your structured{' '}
                    <strong>
                      {submittedSummary.division === 'consulting'
                        ? 'Meraki Consulting Engineers'
                        : 'Meraki Frames'}
                    </strong>{' '}
                    enquiry is ready. Send it immediately via WhatsApp or your email client, or
                    edit your details below.
                  </p>
                  <pre className="mt-4 overflow-x-auto rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] p-4 font-mono text-xs whitespace-pre-wrap text-[#253439]">
                    {submittedSummary.whatsappText}
                  </pre>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                        submittedSummary.whatsappText
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#253439] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FAF8F4] hover:bg-[#182327]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C5A059]" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                        submittedSummary.emailSubject
                      )}&body=${encodeURIComponent(submittedSummary.emailBody)}`}
                      className="inline-flex items-center gap-2 rounded-sm border border-[#253439] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#253439] hover:bg-[#F2EDE3]"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email Draft
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="text-xs font-semibold text-[#A6823E] underline ml-auto"
                    >
                      Edit Enquiry Details
                    </button>
                  </div>
                </div>
              ) : activeTab === 'consulting' ? (
                /* CONSULTING ENQUIRY FORM */
                <form
                  onSubmit={handleConsultingSubmit}
                  className="mt-6 space-y-5 rounded-sm border border-[#E5DEC9] bg-white p-6 shadow-xs sm:p-8"
                >
                  <div className="border-b border-[#E5DEC9] pb-4">
                    <h2 className="font-display text-2xl font-semibold text-[#253439]">
                      Meraki Consulting Engineers — Project Enquiry
                    </h2>
                    <p className="mt-1 text-xs text-[#5C6B70]">
                      Share your mechanical design, hoist/crane, VAVE, TOC/WCM or training requirements.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Name and Organisation *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Rajesh Kulkarni — Apex Cranes Pvt. Ltd."
                        value={consultingForm.nameAndOrg}
                        onChange={(e) =>
                          setConsultingForm({ ...consultingForm, nameAndOrg: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={consultingForm.email}
                        onChange={(e) =>
                          setConsultingForm({ ...consultingForm, email: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXXXXXXX"
                        value={consultingForm.phone}
                        onChange={(e) =>
                          setConsultingForm({ ...consultingForm, phone: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Industry *
                      </label>
                      <select
                        value={consultingForm.industry}
                        onChange={(e) =>
                          setConsultingForm({ ...consultingForm, industry: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      >
                        {consultingData.industries.map((ind) => (
                          <option key={ind.name} value={ind.name}>
                            {ind.name}
                          </option>
                        ))}
                        <option value="Other Manufacturing / Engineering">
                          Other Manufacturing / Engineering
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Consultancy Requirement *
                      </label>
                      <select
                        value={consultingForm.requirement}
                        onChange={(e) =>
                          setConsultingForm({ ...consultingForm, requirement: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      >
                        {consultingData.services.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Preferred Engagement Model
                      </label>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {[
                          'Project-Based Consultancy',
                          'Part-Time / Retainer Advisory',
                          'Remote + Periodic Site Visits',
                        ].map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() =>
                              setConsultingForm({ ...consultingForm, engagementType: mode })
                            }
                            className={`rounded-sm border px-3 py-2 text-xs font-medium transition-colors ${
                              consultingForm.engagementType === mode
                                ? 'border-[#253439] bg-[#253439] text-[#FAF8F4]'
                                : 'border-[#E5DEC9] bg-[#FAF8F4] text-[#5C6B70]'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Project Description *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Describe equipment capacity, current engineering challenge, target timelines or training goals..."
                        value={consultingForm.description}
                        onChange={(e) =>
                          setConsultingForm({ ...consultingForm, description: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#253439] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F4] hover:bg-[#182327]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#C5A059]" />
                    Submit Engineering Enquiry
                  </button>
                </form>
              ) : (
                /* FRAMES ENQUIRY FORM */
                <form
                  onSubmit={handleFramesSubmit}
                  className="mt-6 space-y-5 rounded-sm border border-[#E5DEC9] bg-white p-6 shadow-xs sm:p-8"
                >
                  <div className="border-b border-[#E5DEC9] pb-4">
                    <h2 className="font-display text-2xl font-semibold text-[#253439]">
                      Meraki Frames — Gifting &amp; Décor Enquiry
                    </h2>
                    <p className="mt-1 text-xs text-[#5C6B70]">
                      For ready-to-buy editions, personalised occasion frames, or B2B corporate &amp;
                      hotel orders.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Name and Organisation *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Ananya Deshmukh — Horizon Hospitality / Individual"
                        value={framesForm.nameAndOrg}
                        onChange={(e) =>
                          setFramesForm({ ...framesForm, nameAndOrg: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={framesForm.email}
                        onChange={(e) => setFramesForm({ ...framesForm, email: e.target.value })}
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXXXXXXX"
                        value={framesForm.phone}
                        onChange={(e) => setFramesForm({ ...framesForm, phone: e.target.value })}
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Type of Gifting *
                      </label>
                      <select
                        value={framesForm.giftingType}
                        onChange={(e) =>
                          setFramesForm({ ...framesForm, giftingType: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      >
                        <option value="Corporate Gifting">Corporate Gifting</option>
                        <option value="Home & Office">Home &amp; Office Décor</option>
                        <option value="Hotel & Hospitality">Hotel &amp; Hospitality</option>
                        <option value="Personal & Occasions">Personal &amp; Occasions</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Quantity Required *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., 1 piece, 25 corporate sets, 60 hotel rooms"
                        value={framesForm.quantity}
                        onChange={(e) =>
                          setFramesForm({ ...framesForm, quantity: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Budget per Gift
                      </label>
                      <select
                        value={framesForm.budgetPerGift}
                        onChange={(e) =>
                          setFramesForm({ ...framesForm, budgetPerGift: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      >
                        <option value="Below ₹1,000">Below ₹1,000</option>
                        <option value="₹1,000 – ₹2,500">₹1,000 – ₹2,500</option>
                        <option value="₹2,500 – ₹5,000">₹2,500 – ₹5,000</option>
                        <option value="Above ₹5,000 (Bespoke)">Above ₹5,000 (Bespoke)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Purchasing Model
                      </label>
                      <select
                        value={framesForm.purchasingModel}
                        onChange={(e) =>
                          setFramesForm({ ...framesForm, purchasingModel: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      >
                        <option value="Ready-to-Buy">Ready-to-Buy</option>
                        <option value="Customised Order">Customised Order</option>
                        <option value="Bulk & Institutional">Bulk &amp; Institutional</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#253439]">
                        Personalisation &amp; Occasion Requirements
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Share occasion, positive quote/theme preference, logo branding, sample approval or delivery timeline..."
                        value={framesForm.personalisation}
                        onChange={(e) =>
                          setFramesForm({ ...framesForm, personalisation: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E5DEC9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#253439] focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C5A059] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#182327] hover:bg-[#E2CCA0]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Request Frames Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
