# 🎯 Quick Start Guide

## Installation & Running Locally

```bash
# Navigate to project
cd luxury-interiors

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
# Create production build
npm run build

# Test production build locally
npm start
```

---

# 🚀 GitHub Setup

## Step-by-Step Instructions

### 1. Create GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click the **"+"** icon (top right) → **"New repository"**
3. Fill in:
   - **Repository name**: `luxury-interiors`
   - **Description**: `Luxury interior design website built with Next.js`
   - **Visibility**: Public or Private (your choice)
   - **DO NOT** check "Initialize with README"
4. Click **"Create repository"**

### 2. Push Your Code to GitHub

Your local git repository is already initialized. Now connect it to GitHub:

```bash
# Add your GitHub repository as remote (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/luxury-interiors.git

# Push to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/luxury-interiors.git
git push -u origin main
```

### 3. Verify Upload

Go to your GitHub repository URL and verify all files are uploaded.

---

# 🌐 Deployment Instructions

## Option 1: Vercel (Recommended - Easiest)

### Why Vercel?
- Built by Next.js creators
- Zero configuration
- Automatic deployments
- Free SSL certificate
- Global CDN

### Deploy Steps:

1. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click **"Sign Up"** or **"Log In"**
   - Choose **"Continue with GitHub"**

2. **Import Project**
   - Click **"Add New..."** → **"Project"**
   - Click **"Import Git Repository"**
   - Find and select **"luxury-interiors"**
   - Click **"Import"**

3. **Configure (Auto-detected)**
   - Framework Preset: **Next.js** ✓
   - Root Directory: `./` ✓
   - Build Command: `npm run build` ✓
   - Output Directory: `.next` ✓

4. **Deploy**
   - Click **"Deploy"**
   - Wait 2-3 minutes
   - Done! Your site is live 🎉

5. **Your Live URL**
   - You'll get: `https://luxury-interiors.vercel.app`
   - Or: `https://luxury-interiors-username.vercel.app`

### Add Custom Domain (Optional)

1. In Vercel dashboard, go to **Settings** → **Domains**
2. Enter your domain (e.g., `luxeinteriors.com`)
3. Follow DNS configuration instructions
4. Wait for DNS propagation (5-30 minutes)

---

## Option 2: Netlify

### Deploy Steps:

1. **Go to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Click **"Sign Up"** or **"Log In"**
   - Choose **"GitHub"**

2. **Import Project**
   - Click **"Add new site"** → **"Import an existing project"**
   - Click **"Deploy with GitHub"**
   - Authorize Netlify
   - Select **"luxury-interiors"** repository

3. **Configure Build Settings**
   - Branch: `main`
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Click **"Deploy site"**

4. **Install Next.js Plugin**
   - After deployment, go to **"Plugins"** tab
   - Search: `@netlify/plugin-nextjs`
   - Click **"Install"**
   - Trigger redeploy

5. **Your Live URL**
   - You'll get: `https://random-name-123.netlify.app`
   - Can rename in **Site settings** → **Site details**

---

# 📋 Complete Project Structure

```
luxury-interiors/
│
├── app/                          # Next.js App Router
│   ├── about/
│   │   └── page.tsx             # About page
│   ├── contact/
│   │   └── page.tsx             # Contact page
│   ├── projects/
│   │   └── page.tsx             # Projects portfolio
│   ├── services/
│   │   └── page.tsx             # Services page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout with SEO
│   └── page.tsx                 # Home page
│
├── components/                   # React components
│   ├── CTA.tsx                  # Call-to-action section
│   ├── FeaturedProjects.tsx     # Featured projects grid
│   ├── Footer.tsx               # Site footer
│   ├── Hero.tsx                 # Hero section
│   ├── Navbar.tsx               # Navigation bar
│   ├── Services.tsx             # Services grid
│   └── Testimonials.tsx         # Client testimonials
│
├── public/                       # Static assets (create if needed)
│
├── .gitignore                   # Git ignore rules
├── DEPLOYMENT.md                # Detailed deployment guide
├── README.md                    # Project documentation
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── tsconfig.json                # TypeScript configuration
```

---

# ✅ Features Checklist

## Pages
- ✅ Home page with hero, featured projects, services, testimonials
- ✅ About page with company story, values, team
- ✅ Projects page with portfolio showcase
- ✅ Services page with detailed offerings
- ✅ Contact page with form and locations

## Design
- ✅ Luxury gold and charcoal color scheme
- ✅ Elegant serif typography (Playfair Display)
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Professional imagery from Unsplash

## Technical
- ✅ Next.js 14 with App Router
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ SEO optimized with meta tags
- ✅ Open Graph tags for social sharing
- ✅ Optimized images with Next.js Image
- ✅ React Icons for icons

## Git & Deployment
- ✅ Git initialized
- ✅ Initial commit created
- ✅ .gitignore configured
- ✅ Ready for GitHub
- ✅ Ready for Vercel deployment
- ✅ Ready for Netlify deployment

---

# 🎨 Customization Guide

## Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  luxury: {
    gold: '#D4AF37',        // Change to your gold
    darkGold: '#B8941E',    // Darker shade
    cream: '#F5F5DC',       // Cream/beige
    charcoal: '#2C2C2C',    // Dark gray
    lightGray: '#F8F8F8',   // Light background
  },
}
```

## Update Company Info

1. **Footer** - Edit `components/Footer.tsx`
   - Company name
   - Phone numbers
   - Email addresses
   - Social media links

2. **Contact Page** - Edit `app/contact/page.tsx`
   - Office addresses
   - Contact details
   - Business hours

## Replace Images

Replace Unsplash URLs with your own images:

1. Add images to `public/images/` folder
2. Update image sources in components
3. Or use your own image hosting service

Update `next.config.js` if using external domains:

```javascript
images: {
  domains: ['your-domain.com', 'cdn.example.com'],
}
```

---

# 🔧 Troubleshooting

## Build Errors

```bash
# Clear everything and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

## Port Already in Use

```bash
# Use different port
npm run dev -- -p 3001
```

## Git Push Authentication

If GitHub asks for password:
- Use Personal Access Token instead
- Or set up SSH keys

---

# 📞 Support

Need help? Check:
- `README.md` - Full documentation
- `DEPLOYMENT.md` - Detailed deployment guide
- [Next.js Docs](https://nextjs.org/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)

---

# 🎉 You're Ready!

Your luxury interior design website is complete and ready to deploy. Follow the steps above to:

1. ✅ Push to GitHub
2. ✅ Deploy to Vercel or Netlify
3. ✅ Share your live website!

**Good luck with your luxury interior design brand! 🏆**
