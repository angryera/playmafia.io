# Meta Image Rotation System

This system provides rotating Twitter Card and Open Graph images for different routes in your React SPA.

## Overview

The system uses a **two-part approach**:

1. **Dynamic rotation in React** (`useMetaTags` hook) - Users visiting the site will see different images randomly
2. **Static seed for crawlers** (`updateMetaImage.js`) - Updates the static HTML file for social media crawlers

**Important:** The script targets the built production files in the `dist` folder. Make sure to build your project before running the script.

## Files

- `src/consts/MetaImages.ts` - Centralized image arrays and rotation logic
- `src/pages/HomePage.tsx` - Home page with rotating main images
- `src/pages/GetStartedPage.tsx` - Get started page with rotating signup images
- `src/hooks/useMetaTags.ts` - Hook that dynamically updates meta tags in the browser
- `updateMetaImage.js` - Node.js script that updates the meta tags in dist/index.html for crawlers
- `dist/index.html` - Your production HTML file (gets updated by the script)

**Note:** The script updates the built files in the `dist` folder, not the source `index.html`. Make sure to build your project first with `npm run build`.

## Setup

### Prerequisites

- Node.js installed on your server

### Automated Rotation Setup

#### Option 1: Cron Job (Linux/macOS)

Add to your crontab to run every 5 minutes:

```bash
# Rotate main images (home page and main routes)
*/5 * * * * cd /path/to/frontend && node updateMetaImage.js main

# Rotate signup images (get-started page only)
*/5 * * * * cd /path/to/frontend && node updateMetaImage.js signup
```

Note: You can run both on the same schedule, or give them different schedules as needed.

To edit crontab:
```bash
crontab -e
```

#### Option 2: Windows Task Scheduler

1. Open Task Scheduler
2. Create Basic Task
3. Set trigger: Daily → Recur every 5 minutes
4. Action: Start a program
5. Program: `node`
6. Arguments: `updateMetaImage.js main`
7. Start in: `C:\path\to\frontend`

#### Option 3: Using PM2 (Recommended for Production)

First install PM2:
```bash
npm install -g pm2
```

Create a config file `ecosystem.config.cjs` (note: must be `.cjs` extension for PM2 to work with ESM projects):

```javascript
module.exports = {
  apps: [
    {
      name: 'meta-image-rotator-main',
      script: 'updateMetaImage.js',
      args: 'main',
      cron_restart: '*/5 * * * *', // Every 5 minutes
      autorestart: false,
      watch: false
    },
    {
      name: 'meta-image-rotator-signup',
      script: 'updateMetaImage.js',
      args: 'signup',
      cron_restart: '*/5 * * * *', // Every 5 minutes
      autorestart: false,
      watch: false
    }
  ]
};
```

Start with PM2:
```bash
pm2 start ecosystem.config.cjs
pm2 save
```

This runs two separate PM2 processes, one for main routes and one for the signup route.

### Manual Testing

To test the script manually:

```bash
# First, build the project
npm run build

# Then update with main images (home page and all main routes)
node updateMetaImage.js main

# Or update with signup images (get-started page only)
node updateMetaImage.js signup
```

What gets updated:
- **main**: Updates `dist/index.html` and all main routes (terms-of-service, game-support, updates, roadmap, press-kit)
- **signup**: Updates only `dist/get-started/index.html`

The script will check if the files exist and show an error if you haven't built the project yet.

## How It Works

### For Users (Dynamic Rotation)

When users visit your site:
- Each route calls `getRandomMetaImage()` to pick a random image
- The `useMetaTags` hook updates the meta tags dynamically in the browser
- Different images appear for different routes:
  - **Home page** (`/`) uses images from `MAIN_IMAGES`
  - **Get started page** (`/get-started`) uses images from `SIGNUP_IMAGES`

### For Social Media Crawlers (Static Seed)

Social media crawlers (Twitter, Facebook, etc.) don't execute JavaScript. They only see the initial HTML:
1. The script randomly selects one image from the specified image set
2. It updates both the `og:image` and `twitter:image` meta tags in `dist/index.html`
3. Social media crawlers will see this image when they scrape your page
4. The rotation happens every 5 minutes automatically via cron/Task Scheduler

## Image Sets

### Main Images (Home Page)
10 different banner images for the main landing page

### Signup Images (Get Started Page)
11 different banner images for the sign-up page

## Important Notes

- The script overwrites the existing meta tags in `dist/index.html`
- This only works on the built production files, not the source files
- Run `npm run build` before running the script to ensure the dist folder exists
- For social media crawlers: The static HTML shows ONE image (the one from the script)
- For users in browsers: They see rotating images dynamically updated via React
- Make sure to commit the updated `dist/index.html` after rotation if you're using git
- For the best effect, run this script on your production server where your site is hosted
- Social media platforms cache images, so changes may take time to appear
- If deploying to production, you may need to configure your deployment to keep the dist folder's modified files

## Limitations of SPAs

Since you're using a Single Page Application (SPA):
- All routes share the same initial HTML file (`index.html`)
- Social media crawlers will always see the same image from the static HTML
- The rotating images in React only work for users who have JavaScript enabled
- To have truly different images for different routes on social media, you'd need Server-Side Rendering (SSR)

