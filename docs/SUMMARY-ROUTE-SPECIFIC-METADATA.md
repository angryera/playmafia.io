# Route-Specific Meta Images - Complete Implementation

## ✅ What We Built

A complete pre-rendering system that generates **different Twitter Card images for different routes** in your React SPA.

## 🎯 The Problem

- Single Page Applications (SPAs) use one `index.html` file
- Social media crawlers only see the static HTML (no JavaScript execution)
- All routes appeared to have the same meta tags

## ✨ The Solution

Two-part approach:
1. **Pre-rendering during build** - Generates separate HTML files for each route
2. **Meta tag rotation** - Scripts to update images in the static HTML files

## 📁 Files Created/Modified

### New Files
- `scripts/generate-route-html.js` - Generates route-specific HTML files during build
- `README-PRE-RENDER.md` - Detailed documentation
- `SUMMARY-ROUTE-SPECIFIC-METADATA.md` - This file

### Modified Files
- `package.json` - Added `postbuild` script to generate routes
- `server.js` - Updated to serve correct HTML per route
- `updateMetaImage.js` - Now handles route-specific HTML files
- `ecosystem.config.cjs` - Updated for both main and signup routes
- `UPDATE_META_IMAGES.md` - Updated documentation

## 🚀 How to Use

### 1. Build with Pre-rendering
```bash
npm run build
```

This automatically:
- Builds your React app with Vite
- Runs `postbuild` script
- Generates separate HTML files:
  - `dist/index.html` (home)
  - `dist/get-started/index.html` (signup images)
  - `dist/terms-of-service/index.html`
  - etc.

### 2. Rotate Images Manually
```bash
# Rotate main route images (home + other routes)
node updateMetaImage.js main

# Rotate signup route images (get-started only)
node updateMetaImage.js signup
```

### 3. Automated Rotation with PM2
```bash
pm2 start ecosystem.config.cjs
pm2 save
```

Runs two processes:
- Rotates main images every 5 minutes
- Rotates signup images every 5 minutes

## 📊 Route-Specific Images

| Route | Image Pool | HTML File | Updated By |
|-------|------------|-----------|------------|
| `/` (home) | MAIN_IMAGES (10 images) | `dist/index.html` | `node updateMetaImage.js main` |
| `/get-started` | SIGNUP_IMAGES (11 images) | `dist/get-started/index.html` | `node updateMetaImage.js signup` |
| `/terms-of-service` | MAIN_IMAGES (10 images) | `dist/terms-of-service/index.html` | `node updateMetaImage.js main` |
| `/game-support` | MAIN_IMAGES (10 images) | `dist/game-support/index.html` | `node updateMetaImage.js main` |
| `/updates` | MAIN_IMAGES (10 images) | `dist/updates/index.html` | `node updateMetaImage.js main` |
| `/roadmap` | MAIN_IMAGES (10 images) | `dist/roadmap/index.html` | `node updateMetaImage.js main` |
| `/press-kit` | MAIN_IMAGES (10 images) | `dist/press-kit/index.html` | `node updateMetaImage.js main` |

## 🎨 How It Works

### During Build (npm run build)

```bash
npm run build
├── vite build              # Builds React app
└── postbuild               # generate-route-html.js
    ├── Reads base dist/index.html
    ├── Updates meta tags for each route
    └── Creates separate HTML files
        ├── dist/index.html (with main images)
        ├── dist/get-started/index.html (with signup images)
        └── ... other routes
```

### During Runtime (updateMetaImage.js)

```bash
node updateMetaImage.js main
├── Selects random image from MAIN_IMAGES
└── Updates HTML files:
    ├── dist/index.html
    ├── dist/terms-of-service/index.html
    ├── dist/game-support/index.html
    └── ... other main routes

node updateMetaImage.js signup
├── Selects random image from SIGNUP_IMAGES
└── Updates HTML file:
    └── dist/get-started/index.html
```

## 🔍 How Social Media Crawlers See It

1. **Twitter crawler** visits `https://playmafia.io/get-started`
2. **Express server** serves `dist/get-started/index.html`
3. **Crawler** reads the static HTML with:
   - Title: "Get Started - PlayMafia.io"
   - Description: "Sign up to the best blockchain game..."
   - Image: Random from SIGNUP_IMAGES pool
4. **Result**: Correct Twitter Card for get-started route! 🎉

## ✅ Verification

Test your routes with social media debuggers:
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

Each route will show its specific image and metadata!

## 📝 Next Steps

1. ✅ Build the app: `npm run build`
2. ✅ Deploy the `dist` folder with updated `server.js`
3. ✅ Set up PM2 cron jobs (optional, for automated rotation)
4. ✅ Test with social media debuggers
5. ✅ Share on Twitter/X to see different cards for different routes!

---

**Status**: ✅ Complete and ready for production!

