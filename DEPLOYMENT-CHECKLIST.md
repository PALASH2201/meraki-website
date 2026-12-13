# ✅ Meraki Website Deployment Checklist

**Print this page and check off items as you complete them!**

---

## 📋 PRE-DEPLOYMENT (Already Done ✅)

- [x] Website built successfully (`npm run build` works)
- [x] Contact information updated (email, phone, WhatsApp)
- [x] Git repository initialized locally
- [x] Initial commit created

---

## 🌐 PHASE 1: PUSH TO GITHUB (5 minutes)

### A. Create GitHub Account (if needed)
- [ ] Go to https://github.com/signup
- [ ] Enter email: merakicengg@gmail.com
- [ ] Choose username: ________________
- [ ] Create password: ________________
- [ ] Verify email address
- [ ] Choose "Free" plan

### B. Create Repository
- [ ] Go to https://github.com/new
- [ ] Repository name: `meraki-website`
- [ ] Visibility: Private ☐  Public ☐
- [ ] DON'T check "Initialize with README"
- [ ] Click "Create repository"

### C. Push Code
Open Command Prompt and run:

- [ ] `cd d:\Meraki`
- [ ] `git branch -M main`
- [ ] `git remote add origin https://github.com/YOUR-USERNAME/meraki-website.git`
      (Replace YOUR-USERNAME!)
- [ ] `git push -u origin main`
- [ ] Enter GitHub credentials when prompted
- [ ] ✅ Confirm you see: "Branch 'main' set up..."

**GitHub Repository URL**: _________________________________

---

## 🚀 PHASE 2: DEPLOY TO VERCEL (5 minutes)

### A. Create Vercel Account
- [ ] Go to https://vercel.com/signup
- [ ] Click "Continue with GitHub"
- [ ] Authorize Vercel to access GitHub
- [ ] ✅ Connected successfully

### B. Import & Deploy
- [ ] Click "Add New..." → "Project"
- [ ] Find "meraki-website" repository
- [ ] Click "Import"
- [ ] Confirm settings:
      Framework: Vite ☐
      Build Command: npm run build ☐
      Output Directory: dist ☐
- [ ] Click "Deploy"
- [ ] Wait for build to complete (2-3 minutes)
- [ ] ✅ See "🎉 Your project has been successfully deployed!"

**Vercel Preview URL**: _________________________________
(e.g., https://meraki-website-xyz123.vercel.app)

### C. Test Preview URL
- [ ] Open preview URL in browser
- [ ] Check homepage loads correctly
- [ ] Click navigation menu (About, Services, Collections, etc.)
- [ ] Test WhatsApp button (bottom right)
- [ ] Test on mobile device
- [ ] ✅ Everything works!

---

## 🌍 PHASE 3: MAP CUSTOM DOMAIN (10-60 minutes)

### A. Add Domain in Vercel
- [ ] In Vercel project, click "Settings" tab
- [ ] Click "Domains" in sidebar
- [ ] Enter your domain name: _________________________________
- [ ] Click "Add"
- [ ] ✅ Vercel shows DNS records to add

### B. Note DNS Records from Vercel

**Record 1 (A Record)**:
```
Type:  A
Name:  @ (or root)
Value: ____________________________ (copy from Vercel)
```

**Record 2 (CNAME Record)**:
```
Type:  CNAME
Name:  www
Value: ____________________________ (copy from Vercel)
```

### C. Update DNS at Domain Registrar

**My domain is registered with**: _________________________________
(GoDaddy / Namecheap / BigRock / Google Domains / Other)

**Steps** (varies by registrar):
- [ ] Login to domain registrar account
- [ ] Find "DNS Management" or "Manage DNS"
- [ ] Add A Record (from above)
- [ ] Add CNAME Record (from above)
- [ ] Save changes
- [ ] ✅ DNS records added

### D. Wait for Propagation
- [ ] Wait 10-60 minutes (sometimes up to 24 hours)
- [ ] Check status: https://www.whatsmydns.net
      Enter your domain and check "A" record
- [ ] Go back to Vercel dashboard
- [ ] ✅ Domain shows "Valid Configuration" with checkmark

### E. Verify Domain Works
- [ ] Open your custom domain in browser: https://________________
- [ ] Check HTTPS works (shows padlock 🔒)
- [ ] Test on mobile device
- [ ] ✅ Website loads on custom domain!

---

## 🎉 POST-DEPLOYMENT (Final Checks)

### A. Functionality Testing
- [ ] Test all 6 pages load:
      Home ☐  About ☐  Services ☐  Collections ☐  Gallery ☐  Contact ☐
- [ ] Click all navigation links
- [ ] Test Engineering enquiry form
- [ ] Test Frames enquiry form
- [ ] Click WhatsApp button and verify it opens correctly
- [ ] Test on mobile phone (actual device)
- [ ] Test on different browsers:
      Chrome ☐  Firefox ☐  Safari ☐  Edge ☐

### B. Contact Information Verification
- [ ] Email link opens mail client correctly
- [ ] Phone number displays correctly
- [ ] WhatsApp opens with pre-filled message
- [ ] Forms generate correct WhatsApp/email messages

### C. Content Review
- [ ] All images load properly
- [ ] No "lorem ipsum" or placeholder text
- [ ] Contact information is correct
- [ ] Service descriptions are accurate
- [ ] Frame products and pricing are correct

### D. Mobile Responsiveness
- [ ] Homepage looks good on mobile
- [ ] Navigation menu works on mobile
- [ ] Forms are easy to fill on mobile
- [ ] WhatsApp button is accessible on mobile
- [ ] All text is readable (not too small)

---

## 🔧 OPTIONAL: ANALYTICS & SEO (Day 1-7)

### Google Analytics (Optional)
- [ ] Create Google Analytics account
- [ ] Get tracking code
- [ ] Add to website (requires code change)
- [ ] Verify tracking works

### Google Search Console (Recommended)
- [ ] Go to https://search.google.com/search-console
- [ ] Add your domain
- [ ] Verify ownership
- [ ] Submit sitemap
- [ ] Monitor search performance

### Google Business Profile (Recommended)
- [ ] Create Google Business Profile
- [ ] Add business location: Thane, Maharashtra
- [ ] Add contact information
- [ ] Add website URL
- [ ] Verify business

---

## 📊 SUCCESS METRICS (Track After 1 Week)

### Week 1 Goals:
- [ ] Website accessible 24/7
- [ ] At least 50 visitors
- [ ] At least 2-3 enquiries received
- [ ] Zero technical errors
- [ ] All forms working

### How to Check:
- [ ] Check Vercel analytics (basic, free)
- [ ] Monitor email for enquiries
- [ ] Check WhatsApp for messages
- [ ] Ask 5-10 people to visit and give feedback

---

## 🆘 TROUBLESHOOTING CONTACTS

### If You Get Stuck:

**GitHub Issues**:
- Support: https://support.github.com
- Common issues: Username/password, 2FA tokens

**Vercel Issues**:
- Support: https://vercel.com/support
- Docs: https://vercel.com/docs
- Common issues: Build failures, DNS configuration

**Domain/DNS Issues**:
- Contact your domain registrar support
- Usually respond within 24 hours
- Have your domain name ready

**Website Technical Issues**:
- Check DEPLOYMENT-GUIDE.md in this folder
- Check QUICKSTART.md for content updates
- Review error messages carefully

---

## ✅ FINAL CHECKLIST

Before announcing your website:

- [ ] Website loads on custom domain with HTTPS
- [ ] All 6 pages work correctly
- [ ] Forms tested and working
- [ ] WhatsApp button tested on mobile
- [ ] No broken links or images
- [ ] Looks good on desktop and mobile
- [ ] Contact information is correct
- [ ] Shared with 2-3 people for feedback

---

## 🎊 CONGRATULATIONS!

When all items above are checked, your website is LIVE! 🚀

**Share your website**:
- [ ] Add to email signature
- [ ] Update LinkedIn profile
- [ ] Share on WhatsApp status
- [ ] Add to business cards
- [ ] Tell existing clients

---

## 📅 MAINTENANCE SCHEDULE

### Daily (First Week):
- [ ] Check for enquiries
- [ ] Respond within 24 hours
- [ ] Monitor website uptime

### Weekly:
- [ ] Review visitor analytics
- [ ] Update content if needed
- [ ] Backup important data

### Monthly:
- [ ] Add new projects to gallery
- [ ] Update frame products
- [ ] Review and improve content
- [ ] Check mobile experience

---

**Deployment Started**: _______________  
**Deployment Completed**: _______________  
**Website URL**: _______________

**Notes / Issues Encountered**:
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________

---

**🎉 Well done! Your Meraki website is now live and helping grow your business!**
