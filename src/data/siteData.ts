export const siteConfig = {
  brandName: 'MERAKI',
  tagline: 'Excellence in Engineering. Art in Every Frame.',
  altTagline: 'Where Engineering Meets Creativity.',
  meaning: 'Doing something with soul, creativity and love.',
  brandStory:
    'Meraki represents a philosophy of putting passion, dedication and personal creativity into everything we do. Whether it is engineering a better industrial product or creating a meaningful artistic gift, we believe in delivering work that reflects commitment, quality and thoughtful execution.',
  location: 'Thane, Maharashtra, India',
  serviceArea: 'Mumbai, Thane, Navi Mumbai & Pan India',
  // Placeholder business contact details — update once domain, email & phone are finalised
  email: 'merakicengg@gmail.com',
  phoneDisplay: '+91 9892393351',
  whatsappNumber: '919892393351',  // Format for WhatsApp API: no spaces or + symbol
  gstNote: 'GST & business registration details will be updated upon finalisation.',
  statusNote: 'Contact details are currently configured as placeholders pending final domain & phone confirmation.',
};

export interface EngineeringService {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  highlight: string;
}

export const consultingData = {
  divisionName: 'Meraki Consulting Engineers',
  homeHeading: 'Engineering Excellence. Practical Innovation.',
  homeSubheading: 'Turning engineering experience into measurable business value.',
  homeCopy:
    'With 28+ years as a Functional Head – Design in the hoisting and crane industry, Meraki Consulting Engineers delivers practical, field-proven engineering solutions. We help manufacturers reduce design errors, accelerate new product development, improve equipment reliability and achieve measurable cost reductions through VAVE, TOC and World Class Manufacturing principles.',
  pageHeadline: 'Your Engineering Partner for Better Products and Better Performance.',
  aboutCopy:
    'Meraki Consulting Engineers offers specialised engineering consultancy backed by 28+ years of industry experience in machine design, material handling equipment, hoists and cranes—including extensive tenure as Functional Head – Design in the hoisting and crane industry. Our focus is on helping manufacturing organisations reduce design errors, accelerate product development, improve product reliability and safety, and achieve measurable cost competitiveness.',
  ctaLine: "Have an engineering challenge? Let's discuss a practical solution.",
  services: [
    {
      id: 'hoist-crane',
      code: 'ENG-01',
      title: 'Hoist & Crane Design',
      shortDesc:
        'Complete mechanical design and engineering of material handling and lifting equipment.',
      deliverables: [
        'Wire rope hoists & electric chain hoists',
        'Chain pulley blocks & custom lifting tackle',
        'Single & double girder EOT cranes',
        'Structural & mechanism sizing per IS / FEM / CMAA standards',
      ],
      highlight: '28+ years leadership in hoisting & crane design',
    },
    {
      id: 'mechanical-design',
      code: 'ENG-02',
      title: 'Mechanical Product Design',
      shortDesc:
        'From early concept architecture to release-ready manufacturing documentation.',
      deliverables: [
        'Concept development & feasibility layouts',
        'Detailed 3D modelling & tolerance stack-up',
        'Engineering calculations & manufacturing drawings',
        'Structured BOM & component design standardisation',
      ],
      highlight: 'Production-ready drawings & standardised BOMs',
    },
    {
      id: 'npd',
      code: 'ENG-03',
      title: 'New Product Development (NPD)',
      shortDesc:
        'Structured concept-to-commercialisation execution that accelerates time to market.',
      deliverables: [
        'Concept-to-product engineering roadmap',
        'Prototype build coordination & evaluation',
        'Validation testing & performance benchmarking',
        'Design freeze & smooth manufacturing launch',
      ],
      highlight: 'Concept to commercial product launch',
    },
    {
      id: 'vave',
      code: 'ENG-04',
      title: 'VAVE & Cost Reduction',
      shortDesc:
        'Value Engineering and Value Analysis focused on measurable manufacturing savings without compromising safety.',
      deliverables: [
        'Part count reduction & design simplification',
        'Material grade & weight optimisation',
        'Sub-assembly & fastener standardisation',
        'Manufacturability & fabrication cost reduction',
      ],
      highlight: 'Measurable material & fabrication cost savings',
    },
    {
      id: 'productivity-toc-wcm',
      code: 'ENG-05',
      title: 'Productivity Improvement & Innovation',
      shortDesc:
        'Applying Theory of Constraints (TOC) and World Class Manufacturing (WCM) principles across engineering & production.',
      deliverables: [
        'TOC bottleneck elimination in engineering workflows',
        'WCM-aligned design & process innovation',
        'Drawing standardisation & design automation',
        'Optimised manufacturing processes & fixtures',
      ],
      highlight: 'TOC & WCM driven engineering throughput',
    },
    {
      id: 'design-review',
      code: 'ENG-06',
      title: 'Design Review, Audits & Troubleshooting',
      shortDesc:
        'Independent technical audits, root-cause failure analysis and corrective engineering.',
      deliverables: [
        'Comprehensive design reviews & drawing/BOM audits',
        'Root-cause failure analysis of field breakdowns',
        'Design validation & fatigue/stress verification',
        'Practical corrective actions & retrofit fixes',
      ],
      highlight: 'Eliminate recurring field issues & design errors',
    },
    {
      id: 'engineering-systems',
      code: 'ENG-07',
      title: 'Engineering Systems, FEM & Standards',
      shortDesc:
        'Building repeatable engineering governance, compliance documentation and institutional design knowledge.',
      deliverables: [
        'FEM calculations & standards compliance reviews',
        'Design checklists, DFMEA & engineering standards',
        'Standardised testing & inspection procedures',
        'Structured design repositories & revision control',
      ],
      highlight: 'Repeatable, audit-ready engineering discipline',
    },
    {
      id: 'training',
      code: 'ENG-08',
      title: 'Technical Training & Mentoring',
      shortDesc:
        'Upskilling internal engineering teams with practical industrial design capability.',
      deliverables: [
        'Mechanical & hoist/crane design fundamentals',
        'Hand calculations & safety factor selection',
        'GD&T, manufacturing drawings & BOM discipline',
        'Ongoing mentoring for junior & mid-level engineers',
      ],
      highlight: 'Build lasting internal engineering capability',
    },
  ] as EngineeringService[],
  engagementModels: [
    {
      title: 'Project-Based Consultancy',
      desc: 'Defined scope, milestones and deliverables for a specific hoist/crane model, NPD program, VAVE initiative or design audit.',
      tag: 'Fixed Milestone Scope',
    },
    {
      title: 'Part-Time / Retainer Advisory',
      desc: 'Ongoing senior Design Head guidance for growing manufacturers—covering weekly design reviews, DFMEA sign-offs and team mentoring.',
      tag: 'Fractional Design Head',
    },
    {
      title: 'Remote & Periodic Site Visits',
      desc: 'Flexible hybrid collaboration across Mumbai, Thane, Navi Mumbai and Pan India with scheduled shop-floor and prototype reviews.',
      tag: 'Hybrid Execution',
    },
  ],
  industries: [
    {
      name: 'Material Handling Equipment Manufacturers',
      detail: 'Hoists, EOT cranes, gantry cranes, winches, jib cranes and lifting attachments.',
    },
    {
      name: 'Steel Plants & Metal Processing Industries',
      detail: 'Heavy-duty duty-cycle cranes, ladle/coil handling systems and rugged plant machinery.',
    },
    {
      name: 'Automotive Component Manufacturers',
      detail: 'Line material handling, jigs, fixtures, VAVE initiatives and assembly productivity.',
    },
    {
      name: 'General Engineering & Fabrication Industries',
      detail: 'Structural weldments, process machinery, BOM standardisation and cost optimisation.',
    },
    {
      name: 'Industrial Equipment Manufacturers',
      detail: 'End-to-end NPD, engineering systems, DFMEA and design team capability building.',
    },
  ],
  approach: [
    {
      step: '01',
      title: 'Understand Customer Requirements',
      desc: 'Align on operational duty cycle, target cost, compliance standards, timelines and business goals.',
    },
    {
      step: '02',
      title: 'Review Existing Design & Performance',
      desc: 'Audit drawings, BOMs, calculations, field history and shop-floor constraints.',
    },
    {
      step: '03',
      title: 'Identify Engineering & Cost Opportunities',
      desc: 'Pinpoint reliability risks, TOC bottlenecks, VAVE savings and standardisation levers.',
    },
    {
      step: '04',
      title: 'Develop & Validate Engineering Solutions',
      desc: 'Deliver vetted calculations, optimised 3D/2D designs, DFMEA and prototype test criteria.',
    },
    {
      step: '05',
      title: 'Support Implementation & Commercialisation',
      desc: 'Partner through prototyping, vendor alignment, production rollout and team handover.',
    },
  ],
};

export interface FrameProduct {
  id: string;
  title: string;
  category: 'Corporate Gifting' | 'Home & Office' | 'Hotel & Hospitality' | 'Personal & Occasions';
  style: 'Inspirational' | 'Premium Art' | 'Personalised' | 'Recognition';
  purpose: string;
  finish: string;
  priceIndicator: string;
  purchasingModel: 'Ready-to-Buy' | 'Customised Order' | 'Bulk & Institutional';
  image: string;
}

export const framesData = {
  divisionName: 'Meraki Frames',
  homeHeading: 'Thoughtful Gifts. Timeless Expressions.',
  homeSubheading: 'Art that communicates. Gifts that create lasting memories.',
  homeCopy:
    'Every frame radiates purpose and positive energy. Meraki Frames creates meaningful artistic photo frames designed to inspire, celebrate and honor life\'s special moments—from corporate recognition to personal milestones, boutique hotel décor to home sanctuaries.',
  pageHeadline: 'Gifts with Meaning. Art with Emotion.',
  aboutCopy:
    'Meraki Frames is a creative gifting and décor studio specialising in purposeful photo frames infused with positive energy, inspirational artwork, personalised gifts and premium hospitality décor. Our philosophy is simple: every frame should radiate purpose, express a thought, communicate an emotion and create a lasting memory.',
  frameStyles: [
    {
      title: 'Inspirational & Positive-Energy Frames',
      desc: 'Uplifting thoughts, mindful quotations and purposeful motivation crafted for workspaces, study corners and living spaces.',
    },
    {
      title: 'Premium Art Frames',
      desc: 'Contemporary artistic collections in champagne gold, brushed brass and matte charcoal finishes for sophisticated interiors.',
    },
    {
      title: 'Personalised Frames',
      desc: 'Custom names, dates, messages and cherished photographs thoughtfully composed into heirloom keepsakes.',
    },
    {
      title: 'Recognition Frames',
      desc: 'Dignified corporate appreciation plaques, leadership milestone honours and service-award frames.',
    },
  ],
  contexts: [
    {
      title: 'Corporate Gifting',
      subtitle: 'Purposeful executive & team appreciation',
      items: [
        'Employee appreciation and milestone awards',
        'Client relationship & onboarding gifts',
        'Leadership and retirement honours',
        'Festival and annual corporate gifting',
        'Conference and executive event souvenirs',
      ],
    },
    {
      title: 'Home & Office Décor',
      subtitle: 'Positive energy for everyday spaces',
      items: [
        'Inspirational thought & positive-energy frames',
        'Personalised family & workspace artwork',
        'Anniversary and wedding keepsake frames',
        'Spiritual and serene decorative artwork',
        'Meaningful housewarming gifts',
      ],
    },
    {
      title: 'Hotel & Hospitality Gifting',
      subtitle: 'Curated wall identity for memorable stays',
      items: [
        'Coordinated guest-room artwork series',
        'Lobby and reception statement wall décor',
        'Restaurant and banquet curated themes',
        'Welcome keepsake gifts for VIP guests',
        'Bespoke artwork matched to hotel interiors',
      ],
    },
    {
      title: 'Personal & Occasion Gifting',
      subtitle: 'Celebrations framed with intention',
      items: [
        'Birthdays and milestone anniversaries',
        'Weddings, engagements and blessings',
        'Retirement and heartfelt farewells',
        'Festive and spiritual gifting editions',
        'One-of-a-kind personalised creations',
      ],
    },
  ],
  purchasingModels: [
    {
      number: '01',
      title: 'Ready-to-Buy Collections',
      desc: 'Curated positive-energy and contemporary art frames with transparent fixed pricing—ready for quick dispatch.',
      badge: 'Fixed Pricing',
    },
    {
      number: '02',
      title: 'Customised Individual Orders',
      desc: 'Tailored typography, custom messages, personal photographs and occasion-specific framing designed around your recipient.',
      badge: 'Made to Order',
    },
    {
      number: '03',
      title: 'Bulk & Institutional Orders',
      desc: 'Dedicated B2B fulfilment for corporates, hotels and hospitality projects with sample approval, volume-based quotations, custom packaging and phased delivery planning.',
      badge: 'Corporate & Hotel B2B',
    },
  ],
  b2bConsiderations: [
    'Pre-production physical or digital sample approval',
    'Tiered volume-based quotations tailored to order size',
    'Custom branded gift boxes & protective packaging choices',
    'Scheduled multi-location or phased delivery planning',
  ],
  catalog: [
    {
      id: 'mf-01',
      title: 'Lumina Positive Energy Desk Frame',
      category: 'Home & Office',
      style: 'Inspirational',
      purpose: 'Daily focus, calm ambition & uplifting workspace energy',
      finish: 'Champagne Gold Aluminum / Museum Ivory Matte',
      priceIndicator: 'From ₹1,250',
      purchasingModel: 'Ready-to-Buy',
      image: './images/frames-corporate-home.jpg',
    },
    {
      id: 'mf-02',
      title: 'Aurelia Executive Recognition Frame',
      category: 'Corporate Gifting',
      style: 'Recognition',
      purpose: 'Leadership milestones, annual awards & long-service honours',
      finish: 'Deep Charcoal Wood & Brushed Brass Inlay',
      priceIndicator: 'Custom Volume Quote',
      purchasingModel: 'Bulk & Institutional',
      image: './images/frames-corporate-home.jpg',
    },
    {
      id: 'mf-03',
      title: 'Serene Horizon Hospitality Triptych',
      category: 'Hotel & Hospitality',
      style: 'Premium Art',
      purpose: 'Coordinated guest-room & lobby visual harmony',
      finish: 'Warm Champagne Frame / Textured Gallery Linen',
      priceIndicator: 'Project Quote (MOQ 10+)',
      purchasingModel: 'Bulk & Institutional',
      image: './images/hero-frames.jpg',
    },
    {
      id: 'mf-04',
      title: 'Keepsake Heirloom Portrait & Quote',
      category: 'Personal & Occasions',
      style: 'Personalised',
      purpose: 'Weddings, housewarmings, retirements & milestone birthdays',
      finish: 'Ivory Archival Mount / Champagne Gold Trim',
      priceIndicator: 'From ₹1,850',
      purchasingModel: 'Customised Order',
      image: './images/hero-frames.jpg',
    },
    {
      id: 'mf-05',
      title: 'Gratitude & Purpose Corporate Gift Set',
      category: 'Corporate Gifting',
      style: 'Inspirational',
      purpose: 'Client appreciation, festive gifting & conference souvenirs',
      finish: 'Matte Charcoal Frame with Custom Brand Sleeve',
      priceIndicator: 'From ₹950 / unit (Bulk)',
      purchasingModel: 'Bulk & Institutional',
      image: './images/frames-corporate-home.jpg',
    },
    {
      id: 'mf-06',
      title: 'Sanctuary Spiritual Blessing Frame',
      category: 'Home & Office',
      style: 'Inspirational',
      purpose: 'Positive home aura, new beginnings & housewarming blessings',
      finish: 'Antique Gold Accent / Warm Stone Backing',
      priceIndicator: 'From ₹1,450',
      purchasingModel: 'Ready-to-Buy',
      image: './images/hero-frames.jpg',
    },
  ] as FrameProduct[],
};

export interface GalleryItem {
  id: string;
  division: 'Engineering' | 'Frames';
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-eng-1',
    division: 'Engineering',
    title: 'Double Girder EOT Crane & Wire Rope Hoist Architecture',
    subtitle: 'Hoist & Crane Design Consultancy',
    description:
      'Representative mechanical layout, drum & gearbox sizing, structural compliance and safety margin validation for industrial duty-cycle cranes.',
    tags: ['EOT Crane', 'Wire Rope Hoist', 'FEM / IS Standards'],
    image: './images/hero-engineering.jpg',
  },
  {
    id: 'gal-eng-2',
    division: 'Engineering',
    title: 'Precision Gearbox, BOM Standardisation & VAVE Study',
    subtitle: 'VAVE & Mechanical Product Design',
    description:
      'Representative design simplification, part consolidation and material optimisation workflow reducing fabrication lead time and unit cost.',
    tags: ['VAVE', 'BOM Standardisation', 'DFMEA'],
    image: './images/engineering-cad.jpg',
  },
  {
    id: 'gal-eng-3',
    division: 'Engineering',
    title: 'TOC & WCM Engineering Workflow Transformation',
    subtitle: 'Productivity Improvement & Innovation',
    description:
      'Representative drawing standardisation, checklist governance and bottleneck removal across engineering-to-manufacturing handoff.',
    tags: ['Theory of Constraints', 'WCM', 'Design Systems'],
    image: './images/engineering-cad.jpg',
  },
  {
    id: 'gal-frm-1',
    division: 'Frames',
    title: 'Hospitality Lobby & Suite Wall Curations',
    subtitle: 'Hotel & Hospitality Décor',
    description:
      'Purposefully composed charcoal, ivory and champagne-gold wall frames bringing serene visual identity to guest rooms and executive lounges.',
    tags: ['Hotel Wall Décor', 'Sample Approval', 'Bulk Execution'],
    image: './images/hero-frames.jpg',
  },
  {
    id: 'gal-frm-2',
    division: 'Frames',
    title: 'Executive Recognition & Positive-Energy Desk Editions',
    subtitle: 'Corporate & Office Gifting',
    description:
      'Bespoke appreciation frames and uplifting thought pieces tailored for leadership milestones, annual awards and client relationships.',
    tags: ['Corporate Gifts', 'Positive Energy', 'Custom Packaging'],
    image: './images/frames-corporate-home.jpg',
  },
  {
    id: 'gal-frm-3',
    division: 'Frames',
    title: 'Personalised Occasion & Home Sanctuary Series',
    subtitle: 'Home Décor & Special Occasions',
    description:
      'Thoughtful frames combining fine archival matting, personalised inscriptions and harmonious proportions for weddings, retirements and homes.',
    tags: ['Personalised', 'Housewarming', 'Timeless Gifts'],
    image: './images/hero-frames.jpg',
  },
];
