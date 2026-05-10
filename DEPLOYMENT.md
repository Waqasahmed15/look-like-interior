# Deployment Guide

## 🚀 Vercel Deployment (Recommended)

Vercel is the easiest way to deploy Next.js applications with zero configuration.

### Method 1: Deploy via GitHub (Easiest)

1. **Push your code to GitHub** (see Git Setup below)

2. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign up or log in with your GitHub account

3. **Import Project**
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Choose your `luxury-interiors` repository
   - Click "Import"

4. **Configure Project**
   - Project Name: `luxury-interiors` (or your choice)
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for build to complete
   - Your site will be live at `https://luxury-interiors.vercel.app`

6. **Custom Domain** (Optional)
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to project directory
cd luxury-interiors

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

### Automatic Deployments

Once connected to GitHub:
- Every push to `main` branch = automatic production deployment
- Every pull request = automatic preview deployment
- Zero configuration needed

---

## 🌐 Netlify Deployment

### Method 1: Deploy via GitHub

1. **Push your code to GitHub** (see Git Setup below)

2. **Go to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Sign up or log in with your GitHub account

3. **Import Project**
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your repositories
   - Select your `luxury-interiors` repository

4. **Configure Build Settings**
   - Branch to deploy: `main`
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Click "Show advanced" → "New variable"
   - Add: `NETLIFY_NEXT_PLUGIN_SKIP` = `true`

5. **Install Next.js Plugin**
   - After first deployment, go to "Plugins"
   - Search for "@netlify/plugin-nextjs"
   - Click "Install"

6. **Deploy**
   - Click "Deploy site"
   - Wait 3-5 minutes for build
   - Your site will be live at `https://random-name.netlify.app`

7. **Custom Domain** (Optional)
   - Go to Site Settings → Domain management
   - Click "Add custom domain"
   - Follow DNS configuration instructions

### Method 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Navigate to project directory
cd luxury-interiors

# Login to Netlify
netlify login

# Initialize Netlify site
netlify init

# Deploy to production
netlify deploy --prod
```

---

## 📋 Git Setup Instructions

### Step 1: Initialize Git

```bash
# Navigate to project directory
cd luxury-interiors

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Luxury interior design website"

# Rename branch to main
git branch -M main
```

### Step 2: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click the "+" icon → "New repository"
3. Repository name: `luxury-interiors`
4. Description: "Luxury interior design website built with Next.js"
5. Choose Public or Private
6. **DO NOT** initialize with README, .gitignore, or license
7. Click "Create repository"

### Step 3: Push to GitHub

```bash
# Add GitHub remote (replace with your URL)
git remote add origin https://github.com/YOUR-USERNAME/luxury-interiors.git

# Push to GitHub
git push -u origin main
```

**If you get an authentication error:**
- Use a Personal Access Token instead of password
- Or use SSH: `git remote set-url origin git@github.com:YOUR-USERNAME/luxury-interiors.git`

---

## ✅ Pre-Deployment Checklist

Before deploying, make sure:

- [ ] All dependencies are in `package.json`
- [ ] `npm run build` works locally without errors
- [ ] `npm start` runs the production build successfully
- [ ] All images load correctly
- [ ] All links work properly
- [ ] Contact form is functional (or connected to backend)
- [ ] SEO meta tags are properly set
- [ ] Custom domain DNS is configured (if using)

---

## 🔧 Build Commands Reference

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Create production build
npm run build

# Test production build locally
npm start

# Run linter
npm run lint
```

---

## 🌍 Environment Variables

If you need environment variables (API keys, etc.):

### Vercel
1. Go to Project Settings → Environment Variables
2. Add variables for Production, Preview, and Development
3. Redeploy for changes to take effect

### Netlify
1. Go to Site Settings → Environment variables
2. Add key-value pairs
3. Redeploy for changes to take effect

---

## 📊 Post-Deployment

After successful deployment:

1. **Test your live site**
   - Check all pages load correctly
   - Test navigation
   - Verify images display
   - Test on mobile devices

2. **Set up analytics** (optional)
   - Google Analytics
   - Vercel Analytics
   - Netlify Analytics

3. **Configure custom domain**
   - Add DNS records
   - Enable HTTPS (automatic on Vercel/Netlify)

4. **Monitor performance**
   - Use Lighthouse for performance audits
   - Check Core Web Vitals

---

## 🆘 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild locally
rm -rf .next node_modules
npm install
npm run build
```

### Images Not Loading

- Check `next.config.js` has correct image domains
- Verify image URLs are accessible
- Check image paths are correct

### 404 Errors

- Ensure all page files are in correct directories
- Check file naming (must be `page.tsx` in App Router)
- Verify deployment included all files

---

## 🎉 Success!

Your luxury interior design website is now live and ready to impress clients worldwide!

**Next Steps:**
- Share your live URL
- Add custom domain
- Set up contact form backend
- Add Google Analytics
- Submit to search engines
