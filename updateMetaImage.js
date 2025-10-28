#!/usr/bin/env node

/**
 * This script updates the meta images in route-specific HTML files with rotating banners
 * Run this script every 5 minutes via cron job or task scheduler
 * 
 * Usage: node updateMetaImage.js [imageSet]
 * 
 * imageSet options:
 *   - main (default): Updates home page and all main routes (index.html, terms-of-service, game-support, updates, roadmap, press-kit)
 *   - signup: Updates only the get-started route (get-started/index.html)
 * 
 * What gets updated:
 *   - Open Graph image (og:image)
 *   - Twitter Card image (twitter:image)
 * 
 * Routes updated by each set:
 *   - main: index.html, terms-of-service, game-support, updates, roadmap, press-kit
 *   - signup: get-started
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Main link images (for home page) - same as src/consts/MetaImages.ts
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

// Signup link images (for get-started page) - same as src/consts/MetaImages.ts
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
 * NOTE: This script is designed to work with our pre-rendered route-specific HTML files.
 * The build process (npm run build) generates separate HTML files for each route with 
 * correct metadata. This script allows you to rotate the images in those files.
 * 
 * Social media crawlers will see the correct meta tags for each route since each route
 * has its own pre-rendered HTML file with route-specific metadata.
 */

function getRandomImage(imageSet = 'main') {
  const images = imageSet === 'main' ? MAIN_IMAGES : SIGNUP_IMAGES;
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
}

function updateHtmlFile(filePath, imageUrl) {
  try {
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.log(`⚠ Skipping ${filePath} (file not found)`);
      return;
    }
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Update Open Graph image
    content = content.replace(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${imageUrl}" />`
    );
    
    // Update Twitter Card image
    content = content.replace(
      /<meta name="twitter:image" content="[^"]*" \/>/,
      `<meta name="twitter:image" content="${imageUrl}" />`
    );
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Updated ${path.relative(process.cwd(), filePath)} to: ${imageUrl}`);
  } catch (error) {
    console.error(`✗ Error updating ${filePath}:`, error.message);
  }
}

function updateIndexHtml(imageUrl, imageSet) {
  // Define which routes belong to which image set
  const routeFiles = imageSet === 'main' ? [
    'dist/index.html',
    'dist/terms-of-service/index.html',
    'dist/game-support/index.html',
    'dist/updates/index.html',
    'dist/roadmap/index.html',
    'dist/press-kit/index.html'
  ] : [
    'dist/get-started/index.html'
  ];
  
  // Check if at least one file exists
  const firstFile = path.join(__dirname, routeFiles[0]);
  if (!fs.existsSync(firstFile)) {
    console.error(`✗ Error: ${routeFiles[0]} does not exist. Please build the project first with "npm run build"`);
    process.exit(1);
  }
  
  // Update each route file
  routeFiles.forEach(routeFile => {
    const fullPath = path.join(__dirname, routeFile);
    updateHtmlFile(fullPath, imageUrl);
  });
}

// Get command line argument
const imageSet = process.argv[2] || 'main';

// Validate imageSet
if (!['main', 'signup'].includes(imageSet)) {
  console.error('✗ Invalid imageSet. Use "main" or "signup"');
  process.exit(1);
}

// Get random image
const randomImage = getRandomImage(imageSet);

// Update HTML files
updateIndexHtml(randomImage, imageSet);

console.log(`\n✓ Meta image rotation completed for ${imageSet} page`);
console.log('');
console.log('NOTE: This updates the static HTML files for crawlers.');
console.log('The React app will use rotating images dynamically via useMetaTags hook.');

