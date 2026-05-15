# RAFKUW Website - Setup Instructions

Follow these steps to get the website running locally and ready for deployment.

---

## ✅ Prerequisites

Ensure you have:
- **Node.js** 18+ installed ([nodejs.org](https://nodejs.org))
- **Git** installed ([git-scm.com](https://git-scm.com))
- **npm** or **yarn** package manager
- A code editor (VS Code recommended)

---

## 🛠️ Local Setup (5 minutes)

### 1. Install Dependencies

```bash
cd /path/to/rafkuw-website
npm install
```

This installs all required packages from `package.json`:
- Next.js 15
- React 19
- Framer Motion (animations)
- Tailwind CSS (styling)
- React Hot Toast (notifications)
- React Icons

### 2. Configure Environment Variables

```bash
# Copy example file
cp .env.local.example .env.local

# Edit .env.local with your values
nano .env.local  # or use your preferred editor
```

Add your configuration:
```env
NEXT_PUBLIC_SITE_URL=https://rafkuw.com.kw
NEXT_PUBLIC_WHATSAPP_NUMBER=96550561428
NEXT_PUBLIC_PHONE_NUMBER=+96550561428
NEXT_PUBLIC_EMAIL=rafkuw23@gmail.com
NEXT_PUBLIC_GOOGLE_ANALYTICS=G-XXXXXXXXXX  # Optional, get from Google Analytics
```

### 3. Start Development Server

```bash
npm run dev
```

Output:
```
> rafkuw-website@1.0.0 dev
> next dev

  ▲ Next.js 15.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 1.23s
```

Open **http://localhost:3000** in your browser → You should see the website!

### 4. Test Bilingual Support

- Click the **"العربية / EN"** button in the top right to toggle language
- Notice the layout automatically switches to RTL for Arabic
- Try scrolling through sections to ensure animations work

---

## 📝 Customization Guide

### Change Company Information

Edit `src/config/translations.ts`:

```typescript
export const translations = {
  en: {
    hero: {
      title: 'YOUR COMPANY NAME',  // Change this
      tagline: 'Your tagline here',
    },
    // ... other fields
  },
  ar: {
    hero: {
      title: 'اسم شركتك',  // Arabic version
      tagline: 'شعارك هنا',
    },
  },
};
```

### Change Contact Information

In `src/config/translations.ts`:

```typescript
contact: {
  email: 'your-email@example.com',
  phone: '+965 YOUR NUMBER',
  instagram: '@your-instagram',
}
```

### Update Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  'brand-primary': '#YOUR_COLOR',    // Main blue
  'brand-accent': '#YOUR_ACCENT',    // Accent color
  'brand-light-gray': '#YOUR_GRAY',
}
```

### Modify Team Members

In `src/config/translations.ts`, update:

```typescript
team: {
  members: [
    {
      name: 'New Name',
      title: 'New Title',
      expertise: 'Description',
    },
    // ... add more
  ],
}
```

### Update Services

Add or remove services in `src/config/translations.ts`:

```typescript
services: {
  items: [
    {
      title: 'Service Name',
      description: 'Description here',
      icon: '⚙️',  // Any emoji
    },
  ],
}
```

---

## 🏗️ File Structure Reference

```
rafkuw-website/
├── src/
│   ├── app/
│   │   ├── page.tsx              ← Main home page
│   │   ├── layout.tsx            ← HTML structure & metadata
│   │   └── globals.css           ← Global styles
│   ├── components/
│   │   ├── Header.tsx            ← Navigation bar
│   │   ├── Footer.tsx            ← Footer section
│   │   ├── FloatingWhatsApp.tsx   ← WhatsApp button
│   │   └── sections/             ← All page sections
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── Services.tsx
│   │       ├── Contact.tsx
│   │       └── ... (other sections)
│   └── config/
│       ├── translations.ts       ← All text content
│       └── seo.ts               ← SEO configuration
├── public/
│   ├── robots.txt               ← Search engine rules
│   ├── sitemap.xml              ← Site structure for SEO
│   └── favicon.ico              ← Website icon
├── package.json                 ← Dependencies list
├── tailwind.config.js           ← Styling configuration
├── tsconfig.json                ← TypeScript configuration
├── next.config.js               ← Next.js settings
└── README.md                    ← Full documentation
```

---

## 🚀 Build for Production

### Generate Optimized Build

```bash
npm run build
```

This:
- Compiles all code
- Optimizes images
- Minifies CSS/JS
- Generates sitemaps
- Creates static files

Output size should be < 500KB gzipped.

### Test Production Build Locally

```bash
npm run build
npm run start
```

Open http://localhost:3000 → Should look identical to dev server

---

## ✨ Key Features to Test

### 1. Responsiveness
```
- Open DevTools (F12 or Cmd+Shift+I)
- Toggle device toolbar (Ctrl+Shift+M)
- Test: Mobile (375px), Tablet (768px), Desktop (1920px)
- All sections should reflow properly
```

### 2. Language Switching
```
- Click language toggle button
- All content should switch to Arabic (right-aligned)
- Page should still be functional
- Switching back to English should work smoothly
```

### 3. Animations
```
- Scroll page slowly
- Elements should fade in/slide up on scroll
- Gear icon in hero should spin continuously
- Statistics should count up when visible
- Hover effects on cards should work smoothly
```

### 4. Contact Form
```
- Fill out contact form
- Click "Request Technician"
- WhatsApp should open with prefilled message
- Form data should be included in message
```

### 5. WhatsApp Integration
```
- Click floating WhatsApp button (bottom right)
- Click any WhatsApp link
- Should open WhatsApp with phone number
- Should work on mobile and desktop
```

### 6. SEO Check
```
- Right-click → View Page Source
- Should see:
  - Proper <title> tag
  - <meta name="description">
  - Schema.org JSON-LD scripts
  - <link rel="canonical">
  - hreflang tags
```

---

## 🔧 Troubleshooting

### Port 3000 Already in Use

```bash
# Kill process on port 3000
lsof -i :3000
kill -9 <PID>

# Or use different port
npm run dev -- -p 3001
```

### Styles Not Loading

```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### Images Not Showing

- Check if images exist in `public/` folder
- Use correct relative paths: `/image-name.png`
- Ensure image format is supported (JPEG, PNG, WebP)

### Language Not Switching

```bash
# Check browser localStorage
Open DevTools Console → Type:
localStorage.getItem('lang')

# Clear if stuck
localStorage.clear()
```

---

## 📦 Build Artifacts

### Before Deployment, Verify:

```bash
# Check build output
ls -la .next/

# Should contain:
# - cache/          (Next.js cache)
# - static/         (minified JS/CSS)
# - server/         (server-side code)
# - public/         (static files)
```

### Check Build Size

```bash
# Analyze bundle (optional)
npm run build

# Output shows:
# ✓ Compiled client and server successfully
# Route (pages)         Size     First Load JS
# ...
```

Target:
- First Load JS: < 150KB
- Total bundle: < 500KB (gzipped)

---

## 🚢 Ready to Deploy?

Before going live, ensure:

- [ ] All content is accurate (names, phone, email, services)
- [ ] Links work properly (internal + external)
- [ ] Forms submit successfully
- [ ] Mobile rendering is perfect
- [ ] Analytics tracking is configured
- [ ] Domain is registered
- [ ] SSL certificate is ready

Then proceed to `DEPLOYMENT.md` for detailed deployment steps.

---

## 💡 Tips & Best Practices

### Performance
- Run `npm run build` locally to test production performance
- Check Lighthouse score: should be 90+

### SEO
- All content is SEO-optimized
- Use realistic company information
- Update blog content regularly

### Maintenance
- Keep dependencies updated: `npm update`
- Monitor security alerts: GitHub dependabot
- Check analytics monthly

---

## 📞 Questions?

- **Email:** rafkuw23@gmail.com
- **Phone:** +965 50561428
- **WhatsApp:** https://wa.me/96550561428

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [React Documentation](https://react.dev)

**Enjoy building! 🚀**
