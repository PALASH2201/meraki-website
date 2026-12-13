# 🚀 MERAKI - Complete Deployment Guide to Vercel

**Status**: Repository initialized locally ✅  
**Next**: Push to GitHub and deploy to Vercel

---

## 📋 **Step-by-Step Instructions**

### PART A: Push to GitHub (5 minutes)

#### Step 1: Create GitHub Account (if you don't have one)
1. Go to: https://github.com/signup
2. Enter your email: `merakicengg@gmail.com`
3. Create password and username
4. Verify email
5. Choose "Free" plan

#### Step 2: Create New Repository on GitHub
1. Go to: https://github.com/new
2. **Repository name**: `meraki-website` (lowercase, no spaces)
3. **Description**: `Meraki Consulting Engineers & Meraki Frames - Official Website`
4. **Visibility**: Choose **Private** (recommended) or Public
5. **DON'T** check "Initialize with README" (we already have files)
6. Click **"Create repository"**

#### Step 3: Push Your Code to GitHub

GitHub will show you commands. You need the **"push an existing repository"** commands.

**Open Command Prompt** (Windows) and run these commands one by one:

```bash
cd d:\Meraki

git branch -M main

git remote add origin https://github.com/YOUR-USERNAME/meraki-website.git

git push -u origin main
```

**Replace `YOUR-USERNAME`** with your actual GitHub username!

**Example**: If your username is `palas123`, the command would be:
```bash
git remote add origin https://github.com/palas123/meraki-website.git
```

**When prompted**:
- Enter your GitHub username
- Enter your GitHub password (or Personal Access Token if 2FA is enabled)

✅ **Success indicator**: You'll see "Branch 'main' set up to track remote branch 'main'"

---

### PART B: Deploy to Vercel (5 minutes)

#### Step 1: Create Vercel Account
1. Go to: https://vercel.com/signup
2. Click **"Continue with GitHub"**
3. This will connect your GitHub account to Vercel
4. Authorize Vercel to access your repositories

#### Step 2: Import Your Repository
1. After logging in, click **"Add New..."** → **"Project"**
2. You'll see your GitHub repositories
3. Find **"meraki-website"** and click **"Import"**

#### Step 3: Configure Build Settings

Vercel will auto-detect your Vite project. Confirm these settings:

| Setting | Value |
|---------|-------|
| Framework Preset | **Vite** (auto-detected) |
| Build Command | `npm run build` (auto-filled) |
| Output Directory | `dist` (auto-filled) |
| Install Command | `npm install` (auto-filled) |

**Leave everything as default** - Vercel is smart! ✅

#### Step 4: Deploy

1. Click **"Deploy"** button
2. Wait 2-3 minutes for build to complete
3. You'll see: "🎉 Your project has been successfully deployed!"

You'll get a URL like: `https://meraki-website-xyz123.vercel.app`

✅ **Test your website**: Click the URL and browse your site!

---

### PART C: Map Your Custom Domain (10 minutes)

#### Step 1: Add Domain to Vercel

1. In your Vercel project dashboard, click **"Settings"** tab
2. Click **"Domains"** in the left sidebar
3. Enter your domain name (e.g., `merakiengineers.com` or `meraki.in`)
4. Click **"Add"**

#### Step 2: Choose Configuration Type

Vercel will detect if you're using root domain or subdomain:

**Option A: Root Domain** (e.g., `merakiengineers.com`)
- Recommended for primary website

**Option B: Subdomain** (e.g., `www.merakiengineers.com`)
- Also works, but root is cleaner

#### Step 3: Update DNS Records

Vercel will show you DNS records to add. You need to add these to your domain registrar.

**Typical DNS records needed**:

For **root domain** (e.g., `merakiengineers.com`):
```
Type: A
Name: @ (or leave blank)
Value: 76.76.21.21
TTL: 3600 (or Auto)
```

For **www subdomain**:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600 (or Auto)
```

#### Step 4: Add DNS Records at Your Domain Registrar

This depends on where you bought your domain. Here are instructions for common registrars:

##### If domain is with **GoDaddy**:
1. Go to: https://account.godaddy.com/products
2. Click on your domain
3. Click **"DNS"** or **"Manage DNS"**
4. Click **"Add"** button
5. Add the A record and CNAME record as shown by Vercel
6. Click **"Save"**

##### If domain is with **Namecheap**:
1. Go to: https://ap.www.namecheap.com/domains/list
2. Click **"Manage"** next to your domain
3. Go to **"Advanced DNS"** tab
4. Click **"Add New Record"**
5. Add the A record and CNAME record as shown by Vercel
6. Click **"Save"**

##### If domain is with **BigRock** / **ResellerClub**:
1. Login to your domain control panel
2. Go to **"DNS Management"** or **"Manage DNS"**
3. Add the A record and CNAME record as shown by Vercel
4. Save changes

##### If domain is with **Google Domains**:
1. Go to: https://domains.google.com
2. Click on your domain
3. Click **"DNS"** in left menu
4. Scroll to **"Custom resource records"**
5. Add the A record and CNAME record
6. Click **"Save"**

#### Step 5: Verify Domain

1. Go back to Vercel dashboard
2. Wait 10-60 minutes for DNS propagation
3. Vercel will automatically verify your domain
4. When verified, you'll see a ✅ checkmark next to your domain

#### Step 6: Enable Automatic HTTPS

1. In Vercel, go to **Settings** → **Domains**
2. Your domain should now show **"Valid Configuration"**
3. HTTPS is automatically enabled by Vercel (no action needed!)

---

## 🎉 **DONE! Your Website is Live**

Your website is now accessible at:
- `https://yourdomain.com` (your custom domain)
- `https://meraki-website-xyz.vercel.app` (Vercel preview URL)

---

## 🔄 **How to Update Website in Future**

Whenever you want to update content:

### Method 1: Edit Locally & Push (Recommended)

1. **Edit files** in `d:\Meraki\src\data\siteData.ts`
2. **Test locally**: `npm run dev` and check at `http://localhost:5173`
3. **Commit changes**:
   ```bash
   cd d:\Meraki
   git add .
   git commit -m "Updated contact info / Added new products / etc"
   git push
   ```
4. **Vercel auto-deploys** in 2-3 minutes! ✨

### Method 2: Edit Directly on GitHub (Quick Changes)

1. Go to your repository: `https://github.com/YOUR-USERNAME/meraki-website`
2. Navigate to the file you want to edit
3. Click the **pencil icon** (Edit)
4. Make changes
5. Click **"Commit changes"**
6. Vercel auto-deploys! ✨

---

## 🛠️ **Vercel Dashboard Overview**

### Key Sections:

**Deployments**:
- See all past deployments
- Rollback to previous version if needed
- Each deployment has a unique preview URL

**Analytics** (Optional paid feature):
- Visitor statistics
- Page views
- Performance metrics

**Settings**:
- **Domains**: Add/remove domains
- **Environment Variables**: For API keys (if needed later)
- **Git**: Change connected repository

---

## 📊 **DNS Propagation Time**

- **Minimum**: 10-30 minutes (common)
- **Maximum**: 24-48 hours (rare)
- **Average**: 1-2 hours

**Check DNS propagation**: https://www.whatsmydns.net
- Enter your domain
- Select "A" record
- See if it shows Vercel's IP globally

---

## ✅ **Post-Deployment Checklist**

After your site is live:

- [ ] Test all pages load correctly
- [ ] Test mobile responsive design
- [ ] Click all navigation links
- [ ] Test both enquiry forms (Engineering + Frames)
- [ ] Click WhatsApp button and verify it opens correctly
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Submit test enquiry to verify email works
- [ ] Check website on phone (actual device, not just browser)

---

## 🆘 **Troubleshooting**

### Issue: "Failed to push to GitHub"
**Solution**: 
- Check you have internet connection
- Verify GitHub username/password
- If you have 2FA enabled, create Personal Access Token:
  - Go to: https://github.com/settings/tokens
  - Generate new token (classic)
  - Use this token instead of password when pushing

### Issue: "Vercel build failed"
**Solution**:
- Check the build logs in Vercel dashboard
- Most common issue: missing dependencies
- Run `npm install` and `npm run build` locally to verify it works
- Push fix to GitHub and Vercel will auto-retry

### Issue: "Domain not working after 24 hours"
**Solution**:
- Verify DNS records are exactly as Vercel specified
- Check for typos in DNS records
- Contact your domain registrar support
- Verify domain is not expired

### Issue: "Website shows old content"
**Solution**:
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito/private mode
- Wait 5 minutes for Vercel CDN to update
- Check Vercel dashboard to confirm latest deployment succeeded

### Issue: "WhatsApp button not opening on mobile"
**Solution**:
- Verify `whatsappNumber` in `siteData.ts` is formatted: `919XXXXXXXXXX`
- No spaces, no + symbol, no hyphens
- Must start with country code (91 for India)

---

## 🎓 **Additional Resources**

### Official Documentation:
- **Vercel Docs**: https://vercel.com/docs
- **Vite Docs**: https://vitejs.dev/guide/
- **React Router**: https://reactrouter.com/

### Video Tutorials:
- **Deploy to Vercel**: Search YouTube for "Deploy React to Vercel"
- **Custom Domain Setup**: Search YouTube for "Vercel custom domain"

### Support:
- **Vercel Support**: https://vercel.com/support
- **GitHub Support**: https://support.github.com/

---

## 📞 **Need Help?**

If you get stuck at any step:

1. **Screenshot the error message**
2. **Note which step you're on**
3. **Google the specific error** - often someone else has solved it
4. **Check Vercel community**: https://github.com/vercel/vercel/discussions

---

## 🎉 **Congratulations!**

Once complete, your Meraki website will be:
- ✅ Live on your custom domain with HTTPS
- ✅ Automatically backed up on GitHub
- ✅ Auto-deployed whenever you push changes
- ✅ Globally distributed via Vercel's CDN
- ✅ Fast and secure

**Welcome to the modern web! 🚀**

---

**Created**: January 2025  
**For**: Meraki Consulting Engineers & Meraki Frames  
**Website Location**: `d:\Meraki\`  
**GitHub Repo**: To be created at https://github.com/YOUR-USERNAME/meraki-website
