# RAFKUW – Repair & Fix Kuwait
## Premium Bilingual Corporate Website

A production-ready, enterprise-grade website for RAFKUW, a leading HVAC, building maintenance, and compressor repair company in Kuwait. Built with Next.js, Tailwind CSS, and Framer Motion.

---

## 🌟 Features

### 🌍 Bilingual Support
- **English & Arabic** (RTL/LTR support)
- Dynamic language switching
- SEO-optimized hreflang tags
- Full translation management

### 🎨 Design & UX
- Premium industrial aesthetic
- Royal Blue + White + Accent branding
- Smooth animations with Framer Motion
- Fully responsive (mobile-first)
- Accessible components (WCAG 2.1 AA)

### 📱 Sections
1. **Hero** - Animated gear icon, CTA buttons, trust statistics
2. **About** - Company overview, key highlights
3. **Mission & Vision** - Side-by-side cards with hover effects
4. **Core Values** - 5 value cards with gear icons
5. **Services** - 10 service cards with icons and descriptions
6. **Portfolio** - Image grid with hover overlays
7. **Team** - Leadership team cards with contact options
8. **Statistics** - Animated counters (18 technicians, 20 assistants, etc.)
9. **Clients** - Government & private sector logos
10. **Contracts** - Annual maintenance contract information
11. **Contact** - Contact form + WhatsApp integration
12. **Footer** - Links, social media, newsletter signup

### 🔧 Technical Features

#### SEO & Performance
- ✅ Server-side rendering (Next.js App Router)
- ✅ XML sitemaps (multi-language)
- ✅ robots.txt for search engine crawling
- ✅ Semantic HTML & proper heading hierarchy
- ✅ Schema.org markup (LocalBusiness, Organization, Service)
- ✅ Hreflang tags for English/Arabic variants
- ✅ OpenGraph + Twitter Card metadata
- ✅ Lazy loading images
- ✅ WebP/AVIF image optimization
- ✅ Next.js Image component for best performance

#### Core Web Vitals
- ✅ LCP: < 2.5s (image lazy loading, optimized assets)
- ✅ INP: < 200ms (efficient event handlers)
- ✅ CLS: < 0.1 (fixed dimensions, no layout shifts)

#### Local SEO
- Service area pages (Farwaniya, Hawally, Salmiya, Kuwait City, Mubarak Al Kabeer)
- NAP consistency (Name, Address, Phone)
- Google Business Profile schema
- Local business markup

#### Keyword Optimization
**English:**
- HVAC company Kuwait
- AC repair Kuwait
- Compressor repair Kuwait
- Building maintenance Kuwait
- Industrial HVAC Kuwait
- Emergency AC repair Kuwait

**Arabic:**
- صيانة تكييف الكويت
- تصليح تكييف الكويت
- صيانة ضواغط الكويت
- صيانة مباني الكويت

### 📧 Conversion Features
- WhatsApp CTA (fixed button + inline links)
- Contact form with WhatsApp pre-fill
- Click-to-call buttons
- Sticky navigation
- Clear CTAs above the fold

### 🎯 Special Features
- Floating WhatsApp button on mobile
- Animated statistics counters
- Smooth scroll navigation
- Responsive grid layouts
- Dark footer
- Newsletter signup
- Language toggle

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd rafkuw-website

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your values
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata & schema
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles & animations
│   └── [lang]/             # Language-specific routes
├── components/
│   ├── Header.tsx          # Navigation & language toggle
│   ├── Footer.tsx          # Footer with links & newsletter
│   ├── FloatingWhatsApp.tsx # Floating WhatsApp button
│   └── sections/           # Page sections
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── MissionVision.tsx
│       ├── Values.tsx
│       ├── Services.tsx
│       ├── Portfolio.tsx
│       ├── Team.tsx
│       ├── Statistics.tsx
│       ├── Clients.tsx
│       ├── Contracts.tsx
│       └── Contact.tsx
├── config/
│   ├── translations.ts     # All translations (EN/AR)
│   └── seo.ts              # SEO config & schema
└── public/
    ├── robots.txt
    ├── sitemap.xml
    └── favicon.ico
```

---

## 🎯 SEO Configuration

### Keywords by Page

**Homepage:** HVAC company Kuwait, building maintenance, compressor repair
**Services:** Individual pages for each service
**Location Pages:** Kuwait City, Farwaniya, Hawally, Salmiya, Mubarak Al Kabeer

### Schema Markup

The website includes:
- LocalBusiness schema (address, phone, service areas)
- Organization schema (name, logo, contact)
- Service schema (service types, area served)
- BreadcrumbList (for navigation)

---

## 🔐 Security

- CSP headers configured
- X-Frame-Options enabled
- No sensitive data in client-side code
- Secure form submission via WhatsApp API

---

## 📊 Analytics Setup

Add Google Analytics ID to `.env.local`:

```env
NEXT_PUBLIC_GOOGLE_ANALYTICS=G-XXXXXXXXXX
```

Then configure in layout.tsx:

```tsx
import Script from 'next/script';

<Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
```

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Deploy via Vercel dashboard
# https://vercel.com/import
```

### Custom Server

```bash
npm run build
npm run start
```

### Environment Variables (Production)

Set these in your hosting provider:
- `NEXT_PUBLIC_SITE_URL=https://rafkuw.com.kw`
- `NEXT_PUBLIC_WHATSAPP_NUMBER=96550561428`
- `NEXT_PUBLIC_PHONE_NUMBER=+96550561428`
- `NEXT_PUBLIC_EMAIL=rafkuw23@gmail.com`

---

## 📱 Mobile Optimization

- Mobile-first responsive design
- Touch-friendly buttons & links
- Optimized images for mobile networks
- Fast loading (LCP < 2.5s)
- Sticky WhatsApp CTA

---

## 🌐 Multilingual Support

### Adding New Languages

1. **Extend translations** in `src/config/translations.ts`:
   ```typescript
   export const translations = {
     fr: { ... }
   }
   ```

2. **Update hreflang** in `src/config/seo.ts`

3. **Configure Next.js** i18n in `next.config.js`

---

## 🎨 Customization

### Colors
Edit Tailwind config in `tailwind.config.js`:
```javascript
colors: {
  'brand-primary': '#0052CC',
  'brand-accent': '#00A3E0',
}
```

### Fonts
Configured in `tailwind.config.js`:
- English: Montserrat, Inter
- Arabic: Cairo, Tajawal

### Content
Edit `src/config/translations.ts` for all text content.

---

## 🐛 Troubleshooting

### Build Issues
```bash
# Clear cache
rm -rf .next
npm run build
```

### Language Not Switching
Check browser localStorage for `lang` key.

### Images Not Loading
Ensure image paths are correct and files exist in `public/`.

---

## 📈 Performance Checklist

- ✅ LCP optimized (lazy loading, image optimization)
- ✅ INP optimized (debounced handlers, efficient animations)
- ✅ CLS optimized (fixed image dimensions)
- ✅ Mobile-first responsive
- ✅ SEO-ready with proper markup
- ✅ Accessibility (WCAG 2.1 AA)
- ✅ Security headers configured
- ✅ Fast build time
- ✅ Small bundle size

---

## 📝 License

© 2026 RAFKUW. All rights reserved.

---

## 📞 Support

For issues or questions:
- Email: rafkuw23@gmail.com
- Phone: +965 50561428
- WhatsApp: https://wa.me/96550561428
