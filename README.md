# MERAKI Website

**Excellence in Engineering. Art in Every Frame.**

A premium dual-division website combining:
- **Meraki Consulting Engineers** – 28+ years of specialized hoist, crane & mechanical design consultancy
- **Meraki Frames** – Purposeful positive-energy artistic photo frames for corporate, hotel & home gifting

---

## 🎯 Project Overview

This is a modern, responsive single-page application built with React, TypeScript, and Tailwind CSS featuring:

- **Dual Business Model**: Seamlessly integrates industrial B2B engineering consultancy with premium B2C/B2B artistic gifting
- **Professional Design**: Charcoal (#253439), Champagne Gold (#C5A059), and Ivory (#FAF8F4) color palette
- **SEO Optimized**: Comprehensive meta tags, structured data, and semantic HTML
- **Mobile-First**: Fully responsive across desktop, tablet, and mobile devices
- **Conversion Focused**: Dedicated enquiry pathways, WhatsApp integration, and clear CTAs

---

## 🚀 Tech Stack

- **Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4.1 (custom theme configuration)
- **Routing**: React Router DOM 7.6 (HashRouter for static hosting compatibility)
- **Icons**: Lucide React
- **Build Tool**: Vite 6.3
- **Fonts**: Cormorant Garamond (display), Plus Jakarta Sans (body), JetBrains Mono (code)

---

## 📁 Project Structure

```
d:\Meraki\
├── public\
│   └── images\                      # Product and hero images
├── src\
│   ├── components\                  # Reusable UI components
│   │   ├── Navbar.tsx               # Main navigation with division switcher
│   │   ├── Footer.tsx               # Footer with quick links and contact
│   │   ├── LogoMark.tsx             # Brand logo component
│   │   ├── TrustBadges.tsx          # Credentials & expertise showcase
│   │   ├── TestimonialsSection.tsx  # Client success stories
│   │   ├── WhatsAppButton.tsx       # Floating WhatsApp quick enquiry
│   │   └── FAQSection.tsx           # Expandable FAQ component
│   ├── data\
│   │   └── siteData.ts              # Centralized content and configuration
│   ├── pages\
│   │   ├── HomePage.tsx             # Landing page with dual divisions
│   │   ├── AboutPage.tsx            # Company story and philosophy
│   │   ├── ServicesPage.tsx         # Engineering consultancy services
│   │   ├── CollectionsPage.tsx      # Meraki Frames catalogue
│   │   ├── GalleryPage.tsx          # Project and product portfolio
│   │   └── ContactPage.tsx          # Dual enquiry forms (Eng + Frames)
│   ├── App.tsx                      # Root application component
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Tailwind directives and custom styles
├── index.html                       # HTML template with SEO meta tags
├── package.json                     # Dependencies and scripts
├── tailwind.config.ts               # Tailwind customization
├── tsconfig.json                    # TypeScript configuration
└── vite.config.ts                   # Vite build configuration
```

---

## 🛠️ Local Development

### Prerequisites
- Node.js 18+ and npm installed
- Git (optional, for version control)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd d:\Meraki
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The optimized production build will be created in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 📝 Content Management

All website content is centralized in `src/data/siteData.ts`. Update this file to modify:

- Business contact details (email, phone, WhatsApp)
- Service offerings and deliverables
- Product catalogue for Meraki Frames
- Industries served, engagement models
- Gallery items and testimonials

### Key Configuration Points

**Update before launch:**

1. **Contact Details** (`siteData.ts` → `siteConfig`):
   - `email`: Replace placeholder with actual business email
   - `phoneDisplay`: Replace with actual phone number
   - `whatsappNumber`: Replace with actual WhatsApp number (format: 919XXXXXXXXX)
   - `gstNote`: Add GST registration details

2. **Domain Configuration**:
   - Purchase domain (recommended: meraki-india.com or similar)
   - Update SEO meta tags in `index.html` with final domain URL

3. **Images**:
   - Replace placeholder images in `public/images/` with actual:
     - Engineering project photos
     - Hoist/crane designs (anonymized if needed)
     - Frame product photography
     - Hotel/corporate installation photos

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Charcoal | `#253439` | Primary text, engineering CTA backgrounds |
| Charcoal Deep | `#182327` | Hero sections, footer |
| Champagne Gold | `#C5A059` | Accents, borders, icons |
| Gold Dark | `#A6823E` | Secondary accents |
| Gold Light | `#E2CCA0` | Light accents, highlights |
| Ivory | `#FAF8F4` | Main background |
| Ivory Warm | `#F2EDE3` | Section backgrounds |
| Stone | `#E5DEC9` | Subtle borders |
| Slate Muted | `#5C6B70` | Secondary text |

### Typography

- **Display (Headings)**: Cormorant Garamond – elegant serif for authority
- **Body**: Plus Jakarta Sans – clean, modern sans-serif
- **Code/Technical**: JetBrains Mono – monospace for engineering data

---

## 🔍 SEO & Marketing

### Current SEO Implementation

✅ **On-Page SEO**:
- Title tags optimized for primary keywords
- Meta descriptions (155-160 characters)
- Semantic HTML5 structure
- Alt text on all images
- Structured data (LocalBusiness schema)

✅ **Technical SEO**:
- Mobile-responsive design
- Fast page load (Vite optimization)
- Clean URL structure via React Router
- OpenGraph and Twitter Card tags

### Primary Target Keywords

**Engineering Division**:
- Hoist design consultant India
- Crane design consultancy Mumbai
- VAVE consultant
- Mechanical engineering consultant Thane
- Material handling equipment design

**Frames Division**:
- Premium corporate gifts India
- Personalised artistic frames
- Hotel wall décor
- Luxury gifting solutions
- Positive energy frames

### Local SEO Strategy

- Target: Mumbai, Thane, Navi Mumbai, Maharashtra
- Expand to: Pan India industrial clients (engineering) + nationwide corporate/hotel B2B (frames)

---

## 🚀 Deployment Options

### Option 1: Netlify (Recommended for Static Sites)

1. Build the project: `npm run build`
2. Deploy the `dist/` folder to Netlify
3. Configure custom domain
4. Set up contact form backend (Netlify Forms or external service)

**Netlify Configuration** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 2: Vercel

1. Connect GitHub repository or upload project
2. Vercel auto-detects Vite configuration
3. Deploy with one click

### Option 3: Traditional Web Hosting (cPanel / Shared Hosting)

1. Build: `npm run build`
2. Upload `dist/` folder contents to `public_html/`
3. Ensure `.htaccess` handles SPA routing:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## ✉️ Contact Form Backend

The current contact page generates pre-filled WhatsApp and email links. For database-backed form submissions:

### Option A: Netlify Forms
Add `data-netlify="true"` to form tags and deploy to Netlify.

### Option B: Formspree
Free tier supports 50 submissions/month. Configure endpoint in contact form.

### Option C: Custom Backend
Build Express.js API with Nodemailer to send emails and store in MongoDB/PostgreSQL.

---

## 📋 Pre-Launch Checklist

### Content & Branding
- [ ] Replace all placeholder images with actual photos
- [ ] Finalize business email address
- [ ] Confirm WhatsApp business number
- [ ] Add GST registration details
- [ ] Review all service descriptions for accuracy
- [ ] Verify frame product pricing and availability
- [ ] Obtain client testimonials (with permission)

### Technical
- [ ] Purchase and configure domain
- [ ] Set up professional email (e.g., enquiries@meraki-india.com)
- [ ] Configure DNS records for domain
- [ ] Set up SSL certificate (auto via Netlify/Vercel)
- [ ] Test all forms and CTAs
- [ ] Verify WhatsApp links work correctly
- [ ] Test responsive design on actual devices
- [ ] Run Google PageSpeed Insights
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Analytics or similar

### Legal & Compliance
- [ ] Add Privacy Policy page
- [ ] Add Terms & Conditions
- [ ] Add Refund/Cancellation Policy (for Frames division)
- [ ] Ensure GDPR compliance if serving EU clients
- [ ] Add disclaimer for engineering consultancy scope

---

## 🤝 Maintenance & Updates

### Regular Updates
- Add new engineering projects to gallery (quarterly)
- Refresh frame product catalogue (seasonal collections)
- Update testimonials with actual client feedback
- Monitor and respond to enquiries within 24 hours

### Performance Monitoring
- Track conversion rates from enquiry forms
- Monitor WhatsApp click-through rates
- Analyze top-performing service pages
- A/B test CTA button placement and copy

---

## 📞 Support & Contact

**Website Technical Issues**: [Your development team contact]
**Business Enquiries**:
- Engineering: [To be added]
- Frames: [To be added]

---

## 📄 License

This website is proprietary to Meraki Consulting Engineers & Meraki Frames.

**Built with ❤️ and Meraki (soul, creativity, love)**
