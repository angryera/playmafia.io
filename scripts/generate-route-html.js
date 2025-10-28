#!/usr/bin/env node

/**
 * Generate static HTML files for each route with route-specific metadata
 * This runs after vite build to create separate HTML files for each route
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Main link images (for home page)
const MAIN_IMAGES = [
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/casino-owner.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/crimes.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/destroy.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/family.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/godfather.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/map.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/rob-kill.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/smuggler.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/travel.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/vault.png'
];

// Signup link images (for get-started page)
const SIGNUP_IMAGES = [
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter1.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter2.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter3.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter4.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter5.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter6.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter7.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter8.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter9.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter10.png'
];

/**
 * Get a random image from the specified image set
 * @param {string} imageSet - 'main' for home page, 'signup' for get-started page
 * @returns {string} A random image URL from the set
 */
function getRandomMetaImage(imageSet) {
  const images = imageSet === 'main' ? MAIN_IMAGES : SIGNUP_IMAGES;
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, '../dist');

// Route configurations
const routeConfigs = [
  {
    path: '/',
    title: 'PlayMafia.io',
    description: 'Voted best blockchain Game innovation of 2025.',
    url: 'https://playmafia.io',
    imageType: 'main'
  },
  {
    path: '/get-started',
    title: 'Get Started - PlayMafia.io',
    description: 'Sign up to the best blockchain game of 2025. This link gives extra 5$ bonus',
    url: 'https://playmafia.io/get-started',
    imageType: 'signup'
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service - PlayMafia.io',
    description: 'Read our terms of service and user agreement.',
    url: 'https://playmafia.io/terms-of-service',
    imageType: 'main'
  },
  {
    path: '/game-support',
    title: 'Game Support - PlayMafia.io',
    description: 'Get help and support for PlayMafia.io',
    url: 'https://playmafia.io/game-support',
    imageType: 'main'
  },
  {
    path: '/updates',
    title: 'Updates - PlayMafia.io',
    description: 'Latest updates and news from PlayMafia.io',
    url: 'https://playmafia.io/updates',
    imageType: 'main'
  },
  {
    path: '/roadmap',
    title: 'Roadmap - PlayMafia.io',
    description: 'Our development roadmap for PlayMafia.io',
    url: 'https://playmafia.io/roadmap',
    imageType: 'main'
  },
  {
    path: '/press-kit',
    title: 'Press Kit - PlayMafia.io',
    description: 'Press and media resources for PlayMafia.io',
    url: 'https://playmafia.io/press-kit',
    imageType: 'main'
  }
];

function updateMetaTags(html, config) {
  const randomImage = getRandomMetaImage(config.imageType);
  
  let updatedHtml = html;
  
  // Update or add meta tags
  const metaTags = {
    'description': `<meta name="description" content="${config.description}" />`,
    'og:title': `<meta property="og:title" content="${config.title}" />`,
    'og:description': `<meta property="og:description" content="${config.description}" />`,
    'og:url': `<meta property="og:url" content="${config.url}" />`,
    'og:image': `<meta property="og:image" content="${randomImage}" />`,
    'twitter:card': `<meta name="twitter:card" content="summary_large_image" />`,
    'twitter:title': `<meta name="twitter:title" content="${config.title}" />`,
    'twitter:description': `<meta name="twitter:description" content="${config.description}" />`,
    'twitter:url': `<meta name="twitter:url" content="${config.url}" />`,
    'twitter:image': `<meta name="twitter:image" content="${randomImage}" />`
  };
  
  // Update title
  updatedHtml = updatedHtml.replace(
    /<title>.*?<\/title>/,
    `<title>${config.title}</title>`
  );
  
  // Update or add each meta tag
  Object.entries(metaTags).forEach(([key, value]) => {
    // Try to find existing tag and replace
    const existingTagRegex = new RegExp(
      `<meta\\s+(name|property)="${key.replace(':', '\\:')}"[^>]*>`,
      'i'
    );
    
    if (existingTagRegex.test(updatedHtml)) {
      updatedHtml = updatedHtml.replace(
        existingTagRegex,
        value
      );
    } else {
      // Insert before closing </head> tag
      updatedHtml = updatedHtml.replace('</head>', `  ${value}\n</head>`);
    }
  });
  
  return updatedHtml;
}

async function generateRouteHtml() {
  console.log('Generating route-specific HTML files...');
  
  // Read the base index.html
  const indexPath = path.join(distDir, 'index.html');
  
  if (!fs.existsSync(indexPath)) {
    console.error('✗ Error: dist/index.html not found. Please run "npm run build" first.');
    process.exit(1);
  }
  
  const baseHtml = fs.readFileSync(indexPath, 'utf8');
  
  // Generate HTML for each route
  for (const config of routeConfigs) {
    let updatedHtml = updateMetaTags(baseHtml, config);
    
    const filename = config.path === '/' 
      ? 'index.html' 
      : `${config.path.slice(1)}/index.html`;
    
    const filepath = path.join(distDir, filename);
    
    // Ensure directory exists
    const dir = path.dirname(filepath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(filepath, updatedHtml);
    console.log(`✓ Created ${filename} with metadata for ${config.path}`);
  }
  
  console.log('\n✓ Route HTML generation complete!');
}

generateRouteHtml().catch((error) => {
  console.error('✗ Error generating route HTML:', error);
  process.exit(1);
});

