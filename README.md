# Luxe Interiors - Luxury Interior Design Website

A stunning, production-ready Next.js website for an international luxury interior design brand.

## 🌟 Features

- **Modern Tech Stack**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Fully Responsive**: Beautiful on all devices
- **SEO Optimized**: Proper meta tags, Open Graph, and page titles
- **Performance**: Optimized images with Next.js Image component
- **Luxury Design**: Gold accents, elegant typography, smooth animations
- **Complete Pages**: Home, About, Projects, Services, Contact

## 📁 Project Structure

```
luxury-interiors/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── CTA.tsx
│   ├── FeaturedProjects.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Services.tsx
│   └── Testimonials.tsx
├── public/
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or download the project**

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🔧 Git Setup

### Initialize Git Repository

```bash
cd luxury-interiors
git init
git add .
git commit -m "Initial commit: Luxury interior design website"
git branch -M main
```

### Push to GitHub

1. **Create a new repository on GitHub** (don't initialize with README)

2. **Add remote and push**
```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (optional)
```bash
npm install -g vercel
```

2. **Deploy via GitHub** (Easiest method)
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Deploy via CLI**
```bash
vercel
```

**Vercel Configuration:**
- Framework Preset: Next.js
- Build Command: `npm run build` (auto-detected)
- Output Directory: `.next` (auto-detected)
- Install Command: `npm install` (auto-detected)

### Deploy to Netlify

1. **Create `netlify.toml` in project root**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

2. **Deploy via GitHub**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select your repository
   - Build settings will be auto-detected from netlify.toml
   - Click "Deploy site"

3. **Deploy via CLI**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the luxury color scheme:
```javascript
colors: {
  luxury: {
    gold: '#D4AF37',
    darkGold: '#B8941E',
    cream: '#F5F5DC',
    charcoal: '#2C2C2C',
    lightGray: '#F8F8F8',
  },
}
```

### Images
Replace Unsplash URLs in components with your own images. Update `next.config.js` if using different image domains:
```javascript
images: {
  domains: ['your-image-domain.com'],
}
```

### Content
- Update company information in `components/Footer.tsx`
- Modify project showcases in `app/projects/page.tsx`
- Edit services in `app/services/page.tsx`
- Customize contact details in `app/contact/page.tsx`

## 🔍 SEO

All pages include:
- Unique page titles
- Meta descriptions
- Open Graph tags
- Proper heading hierarchy
- Semantic HTML

## 📱 Pages

- **Home** (`/`) - Hero, featured projects, services, testimonials
- **About** (`/about`) - Company story, values, team
- **Projects** (`/projects`) - Portfolio showcase
- **Services** (`/services`) - Detailed service offerings
- **Contact** (`/contact`) - Contact form and studio locations

## 🛠️ Built With

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library

## 📄 License

This project is ready for commercial use.

## 🤝 Support

For issues or questions, please open an issue on GitHub.

---

**Built with ❤️ for luxury interior design brands**
