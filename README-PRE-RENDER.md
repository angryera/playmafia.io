# Pre-rendering for Route-Specific Metadata

This setup enables **different Twitter Card images and descriptions for each route** using pre-rendering.

## How It Works

1. **Build Phase**: Vite builds the React app as usual
2. **Post-Build Phase**: The `generate-route-html.js` script runs automatically
3. **Route Generation**: Creates separate HTML files for each route with route-specific metadata:
   - `/` → `dist/index.html` (with main images)
   - `/get-started` → `dist/get-started/index.html` (with signup images)
   - `/terms-of-service` → `dist/terms-of-service/index.html`
   - etc.

## Route-Specific Images

Each route gets a **randomly selected image** from its designated image pool:

- **Home route** (`/`): Uses images from `MAIN_IMAGES` (10 images)
- **Get Started route** (`/get-started`): Uses images from `SIGNUP_IMAGES` (11 images)
- **Other routes**: Use images from `MAIN_IMAGES`

## Usage

### During Development
```bash
npm run dev
```
- Runs as normal SPA
- Meta tags update dynamically via `useMetaTags` hook

### Building for Production
```bash
npm run build
```
This will:
1. Build the React app with Vite
2. Automatically run `postbuild` script to generate route-specific HTML files
3. Create separate HTML files for each route with correct metadata

### Regenerating Routes After Manual Changes
```bash
npm run generate-routes
```

## Output Structure

After building, your `dist` folder will have:

```
dist/
  ├── index.html              (home page)
  ├── get-started/
  │   └── index.html         (get-started page)
  ├── terms-of-service/
  │   └── index.html
  ├── game-support/
  │   └── index.html
  ├── updates/
  │   └── index.html
  ├── roadmap/
  │   └── index.html
  └── press-kit/
      └── index.html
```

## Server Configuration

You need to configure your web server to serve the correct HTML file based on the route.

### Express Server (recommended)

Update your `server.js` to handle routing:

```javascript
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(join(__dirname, 'dist')));

// Handle all routes - send appropriate HTML file
const routes = [
  '/',
  '/get-started',
  '/terms-of-service',
  '/game-support',
  '/updates',
  '/roadmap',
  '/press-kit'
];

routes.forEach(route => {
  app.get(route, (req, res) => {
    if (route === '/') {
      res.sendFile(join(__dirname, 'dist', 'index.html'));
    } else {
      res.sendFile(join(__dirname, 'dist', route.slice(1), 'index.html'));
    }
  });
});

// Fallback for API routes or other paths
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name playmafia.io;
    root /path/to/dist;
    index index.html;

    # Route-specific HTML files
    location = / {
        try_files /index.html =404;
    }

    location = /get-started {
        try_files /get-started/index.html =404;
    }

    location = /terms-of-service {
        try_files /terms-of-service/index.html =404;
    }

    location = /game-support {
        try_files /game-support/index.html =404;
    }

    location = /updates {
        try_files /updates/index.html =404;
    }

    location = /roadmap {
        try_files /roadmap/index.html =404;
    }

    location = /press-kit {
        try_files /press-kit/index.html =404;
    }

    # Fallback for client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## How Social Media Crawlers Work

1. **Twitter/Facebook crawler** visits `/get-started`
2. Server serves `dist/get-started/index.html`
3. Crawler reads the **static HTML** with route-specific meta tags
4. Displays the correct image and description!

## Benefits

✅ **Different images per route** for social media  
✅ **SEO-friendly** with proper meta tags  
✅ **Works with social media crawlers** (they see the static HTML)  
✅ **No SSR complexity** - pure static files  
✅ **Fast and scalable** - static file serving  

## Troubleshooting

### Images not updating on social media?

Social media platforms cache images. Use their debuggers:
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

### Need to update meta images for a route?

After changing `src/consts/MetaImages.ts`:
```bash
npm run build  # Rebuilds with new images
```

