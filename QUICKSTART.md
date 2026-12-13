# MERAKI Website - Quick Start Guide

This guide helps you update content and manage your website without technical expertise.

---

## 📝 How to Update Website Content

### Step 1: Locate the Content File

Open this file in a text editor (Notepad, VS Code, or similar):
```
d:\Meraki\src\data\siteData.ts
```

### Step 2: Update Your Contact Information

Find the `siteConfig` section at the top of the file and update:

```typescript
export const siteConfig = {
  // ... other settings ...
  
  // UPDATE THESE:
  email: 'enquiries@meraki-india.com',           // Your business email
  phoneDisplay: '+91 98765 43210',               // Your phone number
  whatsappNumber: '919876543210',                // WhatsApp (no spaces, include 91)
  
  // ... rest of settings ...
};
```

**Important**: The `whatsappNumber` must be in format `91XXXXXXXXXX` (country code + number, no spaces or + symbol)

---

## 🖼️ How to Add/Update Images

### Step 1: Prepare Your Images

1. **For Engineering Projects**:
   - Take clear photos of hoists, cranes, machinery, or design work
   - Anonymize if needed (blur company names, sensitive details)
   - Recommended size: 1200x800 pixels
   - Format: JPG or PNG

2. **For Meraki Frames**:
   - Photograph frames in good natural light
   - Include context shots (frames on walls, in hotels, offices)
   - Show different angles and finishes
   - Same size/format as above

### Step 2: Save Images to Correct Folder

Place your images here:
```
d:\Meraki\public\images\
```

**Example file names**:
- `hero-engineering.jpg` (main engineering header image)
- `hero-frames.jpg` (main frames header image)
- `project-eot-crane-01.jpg`
- `frames-corporate-home.jpg`
- `frames-hotel-lobby.jpg`

### Step 3: Update Image References in Code

Open `d:\Meraki\src\data\siteData.ts` and find the `galleryItems` section:

```typescript
{
  id: 'gal-eng-1',
  division: 'Engineering',
  title: 'Your Project Title',
  subtitle: 'Hoist & Crane Design Consultancy',
  description: 'Brief description of the project...',
  tags: ['EOT Crane', 'Wire Rope Hoist', 'FEM Standards'],
  image: './images/YOUR-NEW-IMAGE-NAME.jpg',  // <-- Change this
}
```

---

## 🛍️ How to Add New Frame Products

Find the `catalog` section in `siteData.ts`:

```typescript
{
  id: 'mf-07',  // Increment the number
  title: 'Your Frame Product Name',
  category: 'Corporate Gifting',  // or 'Home & Office', 'Hotel & Hospitality', 'Personal & Occasions'
  style: 'Inspirational',  // or 'Premium Art', 'Personalised', 'Recognition'
  purpose: 'What occasion or purpose is this frame for?',
  finish: 'Champagne Gold Aluminum / Museum Ivory Matte',
  priceIndicator: 'From ₹1,500',  // or 'Custom Quote'
  purchasingModel: 'Ready-to-Buy',  // or 'Customised Order', 'Bulk & Institutional'
  image: './images/your-frame-photo.jpg',
},
```

Add this new block below the existing products in the catalog array.

---

## 🔧 How to Update Engineering Services

Find the `services` array in `consultingData`:

**To modify an existing service**, find it by its `code` (e.g., `ENG-01`) and update:
- `title`: Service name
- `shortDesc`: Brief description
- `deliverables`: List of what you deliver (keep 4-5 bullet points)
- `highlight`: Key differentiator

**Example**:
```typescript
{
  id: 'hoist-crane',
  code: 'ENG-01',
  title: 'Hoist & Crane Design',
  shortDesc: 'Your updated description here...',
  deliverables: [
    'Your first deliverable',
    'Your second deliverable',
    'Your third deliverable',
    'Your fourth deliverable',
  ],
  highlight: 'Your key achievement or focus',
},
```

---

## 📧 How Contact Forms Work

Currently, your contact forms generate:
1. **Pre-filled WhatsApp message** (opens WhatsApp with form data)
2. **Pre-filled email draft** (opens email client with form data)

### To Receive Emails Directly:

You'll need to set up a form backend service. Options:

**Option 1: Formspree (Easiest)**
1. Go to https://formspree.io
2. Create free account (50 submissions/month)
3. Get your form endpoint URL
4. Contact your developer to integrate it

**Option 2: Netlify Forms (If hosting on Netlify)**
- Automatic when you deploy to Netlify
- Submissions appear in your Netlify dashboard

**Option 3: Custom Backend (For large volume)**
- Requires developer to build backend API
- Can store in database and send email notifications

---

## 🚀 How to Publish Website Updates

### Method 1: Using Netlify (Recommended)

1. Make your changes to `siteData.ts` or add images
2. Contact your developer or use Netlify's deployment:
   - Install Netlify CLI: `npm install -g netlify-cli`
   - Build the site: `npm run build`
   - Deploy: `netlify deploy --prod`

### Method 2: Traditional Hosting (cPanel)

1. Build the website:
   ```
   Open Command Prompt (Windows) or Terminal (Mac)
   Navigate to d:\Meraki
   Run: npm run build
   ```

2. Upload contents:
   - Open your cPanel File Manager
   - Go to `public_html` folder
   - Upload everything from `d:\Meraki\dist\` folder
   - Replace old files

---

## 🆘 Common Issues & Solutions

### "npm command not found"
**Solution**: Node.js is not installed or not in PATH. Download from https://nodejs.org and reinstall.

### "Images not showing"
**Solution**: 
1. Check image file name exactly matches what's in the code
2. Ensure image is in `public/images/` folder
3. Use forward slashes `/` not backslashes `\` in image paths

### "WhatsApp link not working"
**Solution**: 
1. Check `whatsappNumber` has no spaces or special characters
2. Format must be: `919876543210` (country code + number)
3. Test by clicking the floating WhatsApp button on the website

### "Website shows old content after update"
**Solution**: 
1. Clear your browser cache (Ctrl+Shift+Delete)
2. Try in incognito/private browsing mode
3. If still old, re-build and re-deploy

---

## 📞 Need Help?

**For Content Updates**: Follow this guide step-by-step
**For Technical Issues**: Contact your web developer
**For Hosting Questions**: Contact your hosting provider

---

**Remember**: Always make a backup copy of `siteData.ts` before making major changes!
