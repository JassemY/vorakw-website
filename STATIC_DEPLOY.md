# RAFKUW Website - Static File Deployment Guide

This website is now configured as a **static export**, meaning it generates plain HTML/CSS/JS files that you can upload to **any hosting provider**.

---

## 🚀 Build & Deploy in 3 Steps

### Step 1: Build the Static Files

```bash
cd /Users/jasemalyaqoub/Documents/Claude/PROJECTS/Repair and Fix KW HVAC
npm run build
```

This creates an `out/` folder with all static files:
```
out/
├── index.html              (Homepage)
├── en/
│   └── index.html          (English version)
├── ar/
│   └── index.html          (Arabic version)
├── _next/
│   ├── static/
│   │   ├── css/            (Stylesheets)
│   │   └── js/             (JavaScript)
│   └── ...
└── ... (other assets)
```

### Step 2: Test Locally (Optional)

```bash
# Quick test using Python
cd out
python3 -m http.server 8000

# Visit: http://localhost:8000
```

### Step 3: Upload `out/` Folder

Upload the entire `out/` folder to your hosting:

**Option A: File Manager (cPanel, Plesk, etc.)**
1. Login to hosting control panel
2. Open File Manager
3. Navigate to public_html (or www folder)
4. Upload entire `out/` folder
5. Rename `out/` to your domain (optional)
6. Done! Website is live

**Option B: FTP**
```bash
# Using FTP client (Filezilla, WinSCP, etc.)
1. Connect to your FTP server
2. Navigate to public_html
3. Upload entire out/ folder
4. Done!
```

**Option C: SSH/Terminal**
```bash
# Upload via SCP (if you have SSH access)
scp -r out/* user@yourhost.com:/public_html/
```

---

## 📋 Deployment Checklist

- [ ] Run `npm run build`
- [ ] Check `out/` folder exists
- [ ] Check `out/index.html` exists
- [ ] Upload `out/` folder to hosting
- [ ] Visit your domain
- [ ] Test all pages load
- [ ] Test language toggle works
- [ ] Test WhatsApp links work
- [ ] Test contact form works
- [ ] Check mobile responsiveness

---

## ✅ What Gets Generated

The `out/` folder contains **everything needed**:

```
Static Files (HTML):
- index.html (English homepage)
- en/index.html (English version)
- ar/index.html (Arabic version)

Assets:
- _next/static/css/... (Stylesheets)
- _next/static/js/... (JavaScript)
- fonts/... (Web fonts)

Configuration:
- robots.txt (SEO)
- sitemap.xml (SEO)
- favicon.ico (Website icon)
```

**Total Size:** ~500 KB (gzipped ~150 KB)

---

## 🌐 Hosting Provider Setup

### Shared Hosting (Bluehost, GoDaddy, etc.)
1. Login to control panel
2. Go to File Manager
3. Open public_html folder
4. Upload out/ contents
5. Done!

### Netlify (Free)
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=out
```

### Vercel (Free)
```bash
npm install -g vercel
vercel deploy --prod
```

### AWS S3 + CloudFront
```bash
# Configure S3 bucket for static website hosting
# Upload out/ contents to S3
# Point CloudFront to S3
# Done!
```

### Google Cloud Storage
```bash
# gsutil cp -r out/* gs://your-bucket/
```

---

## 🔄 Rebuild When You Make Changes

If you edit content and want to deploy updates:

```bash
# 1. Edit content in src/config/translations.ts
nano src/config/translations.ts

# 2. Rebuild
npm run build

# 3. Upload out/ folder again
# (This overwrites old files with new ones)
```

---

## 🚨 Troubleshooting

### Blank Page After Upload
- Check `out/` folder uploaded completely
- Verify `index.html` exists in upload
- Clear browser cache (Ctrl+Shift+Del)
- Check file permissions (755 for folders, 644 for files)

### Styles Not Loading
- Ensure `_next/` folder uploaded completely
- Check file permissions on CSS files
- Try clearing browser cache

### Images Not Showing
- Verify images in `public/` folder exist
- Check file paths are correct
- Ensure `_next/` folder uploaded

### 404 Errors on Some Pages
- This is normal - all routes go through `index.html`
- Configure `.htaccess` (see below)

---

## 🔧 Server Configuration

### Apache (.htaccess)

If you get 404 errors, create `.htaccess` in your root:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{DOCUMENT_ROOT}%{REQUEST_FILENAME} !-f
  RewriteCond %{DOCUMENT_ROOT}%{REQUEST_FILENAME} !-d
  RewriteRule ^ /index.html [QSA,L]
</IfModule>
```

### Nginx

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## 📊 File Structure After Build

```
out/                           (Upload this entire folder)
├── index.html                 (Main page)
├── robots.txt                 (SEO)
├── sitemap.xml                (SEO)
├── favicon.ico                (Icon)
├── en/
│   └── index.html             (English route)
├── ar/
│   └── index.html             (Arabic route)
└── _next/
    ├── static/
    │   ├── chunks/
    │   ├── css/
    │   └── js/
    └── data/
```

**Total Upload Size:** ~2-3 MB (uncompressed)

---

## ⚡ Performance Tips

1. **Enable Gzip** on your server (compresses 2-3 MB → 500 KB)
2. **Enable browser caching** (cache _next/ folder)
3. **Use CDN** (CloudFlare, Cloudfront, etc.)
4. **Minify in build** (already done automatically)

---

## 🔐 Security

The static export:
- ✅ No server-side code exposed
- ✅ No database connections
- ✅ No secrets in files
- ✅ Safe to upload anywhere
- ✅ Can be served from any CDN

---

## 📞 Support

If issues during deployment:
1. Check this file's Troubleshooting section
2. Verify `out/` folder was built correctly
3. Ensure all files uploaded
4. Check server logs for errors
5. Contact hosting support

---

## 🎉 You're Done!

Once uploaded, your website is live and can be accessed at your domain.

**No server maintenance needed** - it's pure static HTML/CSS/JS!

---

## 📝 Quick Reference

| Task | Command |
|------|---------|
| Build | `npm run build` |
| Test locally | `cd out && python3 -m http.server 8000` |
| Upload | Copy `out/` to hosting |
| Update content | Edit `translations.ts`, rebuild, re-upload |
| Check files | `ls out/` (should see index.html) |

---

**Last Updated:** May 14, 2026
**Version:** 1.0.0 Static Export
